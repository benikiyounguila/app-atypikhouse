import { Injectable, NotFoundException } from "@nestjs/common"
import type { Repository } from "typeorm"
import { User, UserRole } from "../users/entities/user.entity"
import { Property, PropertyStatus } from "../properties/entities/property.entity"
import { Booking, BookingStatus } from "../bookings/entities/booking.entity"
import { EquipmentType } from "./entities/equipment-type.entity"
import { DynamicFieldType } from "./entities/dynamic-field-type.entity"
import { NotificationsService } from "../notifications/notifications.service"
import { InjectRepository } from "@nestjs/typeorm"
import {
  CreateEquipmentTypeDto,
  UpdateEquipmentTypeDto,
  CreateDynamicFieldTypeDto,
  UpdateDynamicFieldTypeDto,
} from "./dto/admin.dto"

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,

    @InjectRepository(Property)
    private propertyRepository: Repository<Property>,

    @InjectRepository(Booking)
    private bookingRepository: Repository<Booking>,

    @InjectRepository(EquipmentType)
    private equipmentTypeRepository: Repository<EquipmentType>,

    @InjectRepository(DynamicFieldType)
    private dynamicFieldTypeRepository: Repository<DynamicFieldType>,

    private notificationsService: NotificationsService,
  ) {}

  // Gestion des utilisateurs
  async getAllUsers(page: number, limit: number, role?: UserRole) {
    const query = this.userRepository.createQueryBuilder("user")

    if (role) {
      query.where(":role = ANY(user.roles)", { role })
    }

    const [users, total] = await query
      .orderBy("user.createdAt", "DESC")
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount()

    return {
      users: users.map((user) => ({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        isEmailVerified: user.isEmailVerified,
        createdAt: user.createdAt,
      })),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    }
  }

  async updateUserRole(userId: string, newRole: UserRole, admin: User) {
    const user = await this.userRepository.findOne({ where: { id: userId } })
    if (!user) {
      throw new NotFoundException("Utilisateur non trouvé")
    }

    const oldRoles = user.role
    user.role = newRole
    await this.userRepository.save(user)

    // Notifier l'utilisateur
    await this.notificationsService.create({
      userId: user.id,
      title: "Changement de rôle",
      message: `Votre rôle a été modifié de ${oldRoles} à ${newRole}`,
      type: "system",
      relatedId: user.id,
    })

    return user
  }

  async updateUserStatus(userId: string, isActive: boolean, admin: User) {
    const user = await this.userRepository.findOne({ where: { id: userId } })
    if (!user) {
      throw new NotFoundException("Utilisateur non trouvé")
    }

    user.isActive = isActive
    await this.userRepository.save(user)

    // Notifier l'utilisateur
    const message = isActive ? "Votre compte a été réactivé" : "Votre compte a été suspendu"
    await this.notificationsService.create({
      userId: user.id,
      title: "Statut du compte",
      message,
      type: "system",
      relatedId: user.id,
    })

    return user
  }

  // Gestion des propriétés
  async getAllProperties(page: number, limit: number, status?: string) {
    const query = this.propertyRepository.createQueryBuilder("property").leftJoinAndSelect("property.owner", "owner")

    if (status) {
      query.where("property.status = :status", { status })
    }

    const [properties, total] = await query
      .orderBy("property.createdAt", "DESC")
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount()

    return {
      properties,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    }
  }

  async updatePropertyStatus(propertyId: string, status: string, reason: string, admin: User) {
    const property = await this.propertyRepository.findOne({
      where: { id: propertyId },
      relations: ["owner"],
    })

    if (!property) {
      throw new NotFoundException("Propriété non trouvée")
    }

    property.status = status as PropertyStatus
    await this.propertyRepository.save(property)

    // Notifier le propriétaire
    let message = `Le statut de votre propriété "${property.title}" a été modifié: ${status}`
    if (reason) {
      message += `. Raison: ${reason}`
    }

    await this.notificationsService.create({
      userId: property.ownerId,
      title: "Statut de propriété modifié",
      message,
      type: "property",
      relatedId: property.id,
    })

    return property
  }

  // Gestion des équipements
  async getAllEquipmentTypes() {
    return this.equipmentTypeRepository.find({
      order: { category: "ASC", name: "ASC" },
    })
  }

  async createEquipmentType(createEquipmentTypeDto: CreateEquipmentTypeDto, admin: User) {
    const equipmentType = this.equipmentTypeRepository.create(createEquipmentTypeDto)
    const savedEquipmentType = await this.equipmentTypeRepository.save(equipmentType)

    // Notifier tous les propriétaires
    await this.notifyOwnersAboutEquipmentChange("Nouvel équipement disponible", savedEquipmentType.name, "added")

    return savedEquipmentType
  }

  async updateEquipmentType(id: string, updateEquipmentTypeDto: UpdateEquipmentTypeDto, admin: User) {
    const equipmentType = await this.equipmentTypeRepository.findOne({ where: { id } })
    if (!equipmentType) {
      throw new NotFoundException("Type d'équipement non trouvé")
    }

    const oldName = equipmentType.name
    Object.assign(equipmentType, updateEquipmentTypeDto)
    const savedEquipmentType = await this.equipmentTypeRepository.save(equipmentType)

    // Notifier tous les propriétaires
    await this.notifyOwnersAboutEquipmentChange(
      "Équipement modifié",
      `${oldName} → ${savedEquipmentType.name}`,
      "modified",
    )

    return savedEquipmentType
  }

  async deleteEquipmentType(id: string, admin: User) {
    const equipmentType = await this.equipmentTypeRepository.findOne({ where: { id } })
    if (!equipmentType) {
      throw new NotFoundException("Type d'équipement non trouvé")
    }

    await this.equipmentTypeRepository.remove(equipmentType)

    // Notifier tous les propriétaires
    await this.notifyOwnersAboutEquipmentChange("Équipement supprimé", equipmentType.name, "removed")
  }

  // Gestion des propriétés dynamiques
  async getAllDynamicFieldTypes(propertyType?: string) {
    const query = this.dynamicFieldTypeRepository.createQueryBuilder("field")

    if (propertyType) {
      query.where("field.propertyType = :propertyType", { propertyType })
    }

    return query.orderBy("field.propertyType", "ASC").addOrderBy("field.displayOrder", "ASC").getMany()
  }

  async createDynamicFieldType(createDynamicFieldTypeDto: CreateDynamicFieldTypeDto, admin: User) {
    const fieldType = this.dynamicFieldTypeRepository.create(createDynamicFieldTypeDto)
    const savedFieldType = await this.dynamicFieldTypeRepository.save(fieldType)

    // Notifier tous les propriétaires du type concerné
    await this.notifyOwnersAboutDynamicFieldChange(
      "Nouvelle propriété disponible",
      savedFieldType.name,
      savedFieldType.propertyType,
      "added",
    )

    return savedFieldType
  }

  async updateDynamicFieldType(id: string, updateDynamicFieldTypeDto: UpdateDynamicFieldTypeDto, admin: User) {
    const fieldType = await this.dynamicFieldTypeRepository.findOne({ where: { id } })
    if (!fieldType) {
      throw new NotFoundException("Type de champ dynamique non trouvé")
    }

    const oldName = fieldType.name
    Object.assign(fieldType, updateDynamicFieldTypeDto)
    const savedFieldType = await this.dynamicFieldTypeRepository.save(fieldType)

    // Notifier tous les propriétaires du type concerné
    await this.notifyOwnersAboutDynamicFieldChange(
      "Propriété modifiée",
      `${oldName} → ${savedFieldType.name}`,
      savedFieldType.propertyType,
      "modified",
    )

    return savedFieldType
  }

  async deleteDynamicFieldType(id: string, admin: User) {
    const fieldType = await this.dynamicFieldTypeRepository.findOne({ where: { id } })
    if (!fieldType) {
      throw new NotFoundException("Type de champ dynamique non trouvé")
    }

    await this.dynamicFieldTypeRepository.remove(fieldType)

    // Notifier tous les propriétaires du type concerné
    await this.notifyOwnersAboutDynamicFieldChange(
      "Propriété supprimée",
      fieldType.name,
      fieldType.propertyType,
      "removed",
    )
  }

  // Statistiques
  async getDashboardStats(user: User) {
    if (user.role === UserRole.ADMIN) {
      const [totalUsers, totalProperties, totalBookings, pendingProperties, pendingReviews] = await Promise.all([
        this.userRepository.count(),
        this.propertyRepository.count(),
        this.bookingRepository.count(),
        this.propertyRepository.count({ where: { status: PropertyStatus.PENDING } }),
        // Assuming we have a reviews repository
        0, // this.reviewRepository.count({ where: { isModerated: false } })
      ])

      const revenueResult = await this.bookingRepository
        .createQueryBuilder("booking")
        .select("SUM(booking.totalPrice)", "totalRevenue")
        .where("booking.status = :status", { status: BookingStatus.CONFIRMED })
        .getRawOne()

      return {
        totalUsers,
        totalProperties,
        totalBookings,
        pendingProperties,
        pendingReviews,
        totalRevenue: Number.parseFloat(revenueResult.totalRevenue) || 0,
      }
    } else if (user.role === UserRole.OWNER) {
      const [ownerProperties, ownerBookings, pendingOwnerBookings, ownerRevenueResult] = await Promise.all([
        this.propertyRepository.count({ where: { ownerId: user.id } }),
        this.bookingRepository.count({ where: { property: { ownerId: user.id } } }),
        this.bookingRepository.count({ where: { property: { ownerId: user.id }, status: BookingStatus.PENDING } }),
        this.bookingRepository
          .createQueryBuilder("booking")
          .select("SUM(booking.totalPrice)", "totalRevenue")
          .leftJoin("booking.property", "property")
          .where("property.ownerId = :ownerId", { ownerId: user.id })
          .andWhere("booking.status = :status", { status: BookingStatus.CONFIRMED })
          .getRawOne(),
      ])

      return {
        ownerProperties,
        ownerBookings,
        pendingOwnerBookings,
        ownerRevenue: Number.parseFloat(ownerRevenueResult.totalRevenue) || 0,
      }
    } else if (user.role === UserRole.TENANT) {
      const [tenantBookings, pendingTenantBookings, confirmedTenantBookings] = await Promise.all([
        this.bookingRepository.count({ where: { tenantId: user.id } }),
        this.bookingRepository.count({ where: { tenantId: user.id, status: BookingStatus.PENDING } }),
        this.bookingRepository.count({ where: { tenantId: user.id, status: BookingStatus.CONFIRMED } }),
      ])

      return {
        tenantBookings,
        pendingTenantBookings,
        confirmedTenantBookings,
      }
    }
    return {}
  }

  async getBookingReports(startDate: string, endDate: string) {
    const bookings = await this.bookingRepository
      .createQueryBuilder("booking")
      .leftJoinAndSelect("booking.property", "property")
      .leftJoinAndSelect("booking.tenant", "tenant")
      .where("booking.createdAt BETWEEN :startDate AND :endDate", { startDate, endDate })
      .orderBy("booking.createdAt", "DESC")
      .getMany()

    const stats = await this.bookingRepository
      .createQueryBuilder("booking")
      .select([
        "COUNT(*) as totalBookings",
        "SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) as confirmedBookings",
        "SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelledBookings",
        "AVG(totalPrice) as averagePrice",
        "SUM(totalPrice) as totalRevenue",
      ])
      .where("booking.createdAt BETWEEN :startDate AND :endDate", { startDate, endDate })
      .getRawOne()

    return { bookings, stats }
  }

  async getRevenueReports(startDate: string, endDate: string) {
    const revenueByMonth = await this.bookingRepository
      .createQueryBuilder("booking")
      .select([
        "DATE_FORMAT(booking.createdAt, '%Y-%m') as month",
        "SUM(booking.totalPrice) as revenue",
        "COUNT(*) as bookingCount",
      ])
      .where("booking.createdAt BETWEEN :startDate AND :endDate", { startDate, endDate })
      .andWhere("booking.status = :status", { status: BookingStatus.CONFIRMED })
      .groupBy("DATE_FORMAT(booking.createdAt, '%Y-%m')")
      .orderBy("month", "ASC")
      .getRawMany()

    const revenueByPropertyType = await this.bookingRepository
      .createQueryBuilder("booking")
      .leftJoin("booking.property", "property")
      .select(["property.type as propertyType", "SUM(booking.totalPrice) as revenue", "COUNT(*) as bookingCount"])
      .where("booking.createdAt BETWEEN :startDate AND :endDate", { startDate, endDate })
      .andWhere("booking.status = :status", { status: BookingStatus.CONFIRMED })
      .groupBy("property.type")
      .getRawMany()

    return { revenueByMonth, revenueByPropertyType }
  }

  // Méthodes utilitaires pour les notifications
  private async notifyOwnersAboutEquipmentChange(title: string, equipmentName: string, action: string) {
    const owners = await this.userRepository.find({ where: { role: UserRole.OWNER } })

    const notifications = owners.map((owner) => ({
      userId: owner.id,
      title,
      message: `L'équipement "${equipmentName}" a été ${action === "added" ? "ajouté" : action === "modified" ? "modifié" : "supprimé"}`,
      type: "system" as const,
      relatedId: null,
    }))

    await Promise.all(notifications.map((notification) => this.notificationsService.create(notification)))
  }

  private async notifyOwnersAboutDynamicFieldChange(
    title: string,
    fieldName: string,
    propertyType: string,
    action: string,
  ) {
    // Trouver tous les propriétaires qui ont des propriétés de ce type
    const owners = await this.userRepository
      .createQueryBuilder("user")
      .leftJoin("user.properties", "property")
      .where(":role = ANY(user.roles)", { role: UserRole.OWNER })
      .andWhere("property.type = :propertyType", { propertyType })
      .getMany()

    const notifications = owners.map((owner) => ({
      userId: owner.id,
      title,
      message: `La propriété "${fieldName}" pour les ${propertyType} a été ${action === "added" ? "ajoutée" : action === "modified" ? "modifiée" : "supprimée"}`,
      type: "property" as const,
      relatedId: null,
    }))

    await Promise.all(notifications.map((notification) => this.notificationsService.create(notification)))
  }
}
