import { Injectable, NotFoundException, ForbiddenException, ConflictException } from "@nestjs/common"
import type { Repository } from "typeorm"
import { User, UserRole } from "./entities/user.entity"
import { CreateUserDto, UpdateUserDto, UpdateProfileDto } from "./dto/user.dto"
import { Property } from "../properties/entities/property.entity"
import { Booking } from "../bookings/entities/booking.entity"
import { Review } from "../reviews/entities/review.entity"
import { NotificationsService } from "../notifications/notifications.service"
import * as bcrypt from "bcryptjs"
import { InjectRepository } from "@nestjs/typeorm"

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Property)
    private propertyRepository: Repository<Property>,
    @InjectRepository(Booking)
    private bookingRepository: Repository<Booking>,
    @InjectRepository(Review)
    private reviewRepository: Repository<Review>,
    private notificationsService: NotificationsService,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findOne({
      where: { email: createUserDto.email },
    });
  
    if (existingUser) {
      throw new ConflictException("Un utilisateur avec cet email existe déjà");
    }
  
    const hashedPassword = await bcrypt.hash(createUserDto.password, 12); // ✅ Hash ici
  
    const user = this.userRepository.create({
      ...createUserDto,
      password: hashedPassword,
    });
  
    const savedUser = await this.userRepository.save(user);
  
    await this.notificationsService.create({
      userId: savedUser.id,
      title: "Bienvenue sur AtypikHouse !",
      message: "Votre compte a été créé avec succès. Découvrez nos habitats atypiques uniques.",
      type: "system",
      relatedId: savedUser.id,
    });
  
    const { password, ...result } = savedUser;
    return result as User;
  }

  async findAll(page: number, limit: number, role?: UserRole) {
    const query = this.userRepository.createQueryBuilder("user")

    if (role) {
      query.where(":role = ANY(user.roles)", { role })
    }

    const [users, total] = await query
      .select([
        "user.id",
        "user.firstName",
        "user.lastName",
        "user.email",
        "user.roles",
        "user.isActive",
        "user.isEmailVerified",
        "user.createdAt",
        "user.updatedAt",
      ])
      .orderBy("user.createdAt", "DESC")
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount()

    return {
      users,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    }
  }

  async findById(id: string, currentUser?: User): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
      select: [
        "id",
        "firstName",
        "lastName",
        "email",
        "phone",
        "role",
        "isActive",
        "isEmailVerified",
        "avatar",
        "createdAt",
        "updatedAt",
      ],
    })

    if (!user) {
      throw new NotFoundException("Utilisateur non trouvé")
    }

    // Seuls les admins ou l'utilisateur lui-même peuvent voir certaines infos
    if (currentUser && currentUser.id !== id && currentUser.role !== UserRole.ADMIN) {
      const { email, phone, isEmailVerified, ...publicInfo } = user
      return publicInfo as User
    }

    return user
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } })
  }

  async updateProfile(userId: string, updateProfileDto: UpdateProfileDto): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } })

    if (!user) {
      throw new NotFoundException("Utilisateur non trouvé")
    }

    // Vérifier si l'email est déjà utilisé par un autre utilisateur
    if (updateProfileDto.email && updateProfileDto.email !== user.email) {
      const existingUser = await this.userRepository.findOne({
        where: { email: updateProfileDto.email },
      })

      if (existingUser) {
        throw new ConflictException("Cet email est déjà utilisé")
      }

      // Si l'email change, marquer comme non vérifié
      user.isEmailVerified = false
    }

    // Hash du nouveau mot de passe si fourni
    if (updateProfileDto.password) {
      updateProfileDto.password = await bcrypt.hash(updateProfileDto.password, 12)
    }

    Object.assign(user, updateProfileDto)
    const savedUser = await this.userRepository.save(user)

    const { password, ...result } = savedUser
    return result as User
  }

  async update(id: string, updateUserDto: UpdateUserDto, admin: User): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } })

    if (!user) {
      throw new NotFoundException("Utilisateur non trouvé")
    }

    // Vérifier si l'email est déjà utilisé
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.userRepository.findOne({
        where: { email: updateUserDto.email },
      })

      if (existingUser) {
        throw new ConflictException("Cet email est déjà utilisé")
      }
    }

    // Hash du mot de passe si fourni
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 12)
    }

    const oldRoles = user.role
    Object.assign(user, updateUserDto)
    const savedUser = await this.userRepository.save(user)

    // Notifier l'utilisateur si son rôle a changé
    if (oldRoles !== savedUser.role) {
      await this.notificationsService.create({
        userId: savedUser.id,
        title: "Changement de rôle",
        message: `Votre rôle a été modifié de ${oldRoles} à ${savedUser.role} par un administrateur.`,
        type: "system",
        relatedId: savedUser.id,
      })
    }

    const { password, ...result } = savedUser
    return result as User
  }

  async updateRole(userId: string, newRole: UserRole, admin: User): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } })

    if (!user) {
      throw new NotFoundException("Utilisateur non trouvé")
    }

    const oldRoles = user.role
    user.role = newRole
    const savedUser = await this.userRepository.save(user)

    // Notifier l'utilisateur
    await this.notificationsService.create({
      userId: savedUser.id,
      title: "Changement de rôle",
      message: `Votre rôle a été modifié de ${oldRoles} à ${newRole}.`,
      type: "system",
      relatedId: savedUser.id,
    })

    const { password, ...result } = savedUser
    return result as User
  }

  async updateStatus(userId: string, isActive: boolean, admin: User): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } })

    if (!user) {
      throw new NotFoundException("Utilisateur non trouvé")
    }

    user.isActive = isActive
    const savedUser = await this.userRepository.save(user)

    // Notifier l'utilisateur
    const message = isActive ? "Votre compte a été réactivé." : "Votre compte a été suspendu."
    await this.notificationsService.create({
      userId: savedUser.id,
      title: "Statut du compte modifié",
      message,
      type: "system",
      relatedId: savedUser.id,
    })

    const { password, ...result } = savedUser
    return result as User
  }

  async search(query: string, role?: UserRole) {
    const queryBuilder = this.userRepository
      .createQueryBuilder("user")
      .select([
        "user.id",
        "user.firstName",
        "user.lastName",
        "user.email",
        "user.role",
        "user.isActive",
        "user.createdAt",
      ])
      .where("user.firstName LIKE :query OR user.lastName LIKE :query OR user.email LIKE :query", {
        query: `%${query}%`,
      })

    if (role) {
      queryBuilder.andWhere("user.role = :role", { role })
    }

    return queryBuilder.orderBy("user.firstName", "ASC").limit(20).getMany()
  }

  async remove(id: string, admin: User): Promise<void> {
    const user = await this.userRepository.findOne({ where: { id } })

    if (!user) {
      throw new NotFoundException("Utilisateur non trouvé")
    }

    // Ne pas permettre la suppression d'un admin par un autre admin
    if (user.role === UserRole.ADMIN && admin.id !== user.id) {
      throw new ForbiddenException("Impossible de supprimer un autre administrateur")
    }

    await this.userRepository.remove(user)
  }

  async getUserProperties(userId: string, currentUser: User) {
    // Seuls les propriétaires peuvent voir leurs propriétés, ou les admins
    if (currentUser.id !== userId && currentUser.role !== UserRole.ADMIN) {
      throw new ForbiddenException("Accès non autorisé")
    }

    return this.propertyRepository.find({
      where: { ownerId: userId },
      relations: ["reviews"],
      order: { createdAt: "DESC" },
    })
  }

  async getUserBookings(userId: string, currentUser: User) {
    // Seuls l'utilisateur lui-même ou les admins peuvent voir les réservations
    if (currentUser.id !== userId && currentUser.role !== UserRole.ADMIN) {
      throw new ForbiddenException("Accès non autorisé")
    }

    return this.bookingRepository.find({
      where: { tenantId: userId },
      relations: ["property"],
      order: { createdAt: "DESC" },
    })
  }

  async getUserReviews(userId: string) {
    return this.reviewRepository.find({
      where: { authorId: userId, isApproved: true },
      relations: ["property"],
      order: { createdAt: "DESC" },
    })
  }

  async getUserStats(userId: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } })

    if (!user) {
      throw new NotFoundException("Utilisateur non trouvé")
    }

    const stats: any = {
      joinDate: user.createdAt,
      role: user.role,
    }

    if (user.role === UserRole.OWNER) {
      const [propertiesCount, totalBookings, totalRevenue] = await Promise.all([
        this.propertyRepository.count({ where: { ownerId: userId } }),
        this.bookingRepository
          .createQueryBuilder("booking")
          .leftJoin("booking.property", "property")
          .where("property.ownerId = :userId", { userId })
          .getCount(),
        this.bookingRepository
          .createQueryBuilder("booking")
          .leftJoin("booking.property", "property")
          .select("SUM(booking.totalPrice)", "total")
          .where("property.ownerId = :userId", { userId })
          .andWhere("booking.status = :status", { status: "confirmed" })
          .getRawOne(),
      ])

      stats.propertiesCount = propertiesCount
      stats.totalBookings = totalBookings
      stats.totalRevenue = Number.parseFloat(totalRevenue?.total) || 0
            } else if (user.role === UserRole.TENANT) {
      const [bookingsCount, totalSpent, reviewsCount] = await Promise.all([
        this.bookingRepository.count({ where: { tenantId: userId } }),
        this.bookingRepository
          .createQueryBuilder("booking")
          .select("SUM(booking.totalPrice)", "total")
          .where("booking.tenantId = :userId", { userId })
          .andWhere("booking.status = :status", { status: "confirmed" })
          .getRawOne(),
        this.reviewRepository.count({ where: { authorId: userId } }),
      ])

      stats.bookingsCount = bookingsCount
      stats.totalSpent = Number.parseFloat(totalSpent?.total) || 0
      stats.reviewsCount = reviewsCount
    }

    return stats
  }
}
