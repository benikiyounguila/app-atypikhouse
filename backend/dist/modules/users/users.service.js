"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const user_entity_1 = require("./entities/user.entity");
const property_entity_1 = require("../properties/entities/property.entity");
const booking_entity_1 = require("../bookings/entities/booking.entity");
const review_entity_1 = require("../reviews/entities/review.entity");
const notifications_service_1 = require("../notifications/notifications.service");
const bcrypt = require("bcryptjs");
const typeorm_1 = require("@nestjs/typeorm");
let UsersService = class UsersService {
    constructor(userRepository, propertyRepository, bookingRepository, reviewRepository, notificationsService) {
        this.userRepository = userRepository;
        this.propertyRepository = propertyRepository;
        this.bookingRepository = bookingRepository;
        this.reviewRepository = reviewRepository;
        this.notificationsService = notificationsService;
    }
    async create(createUserDto) {
        const existingUser = await this.userRepository.findOne({
            where: { email: createUserDto.email },
        });
        if (existingUser) {
            throw new common_1.ConflictException("Un utilisateur avec cet email existe déjà");
        }
        const hashedPassword = await bcrypt.hash(createUserDto.password, 12);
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
        return result;
    }
    async findAll(page, limit, role) {
        const query = this.userRepository.createQueryBuilder("user");
        if (role) {
            query.where(":role = ANY(user.roles)", { role });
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
            .getManyAndCount();
        return {
            users,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    }
    async findById(id, currentUser) {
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
        });
        if (!user) {
            throw new common_1.NotFoundException("Utilisateur non trouvé");
        }
        if (currentUser && currentUser.id !== id && currentUser.role !== user_entity_1.UserRole.ADMIN) {
            const { email, phone, isEmailVerified, ...publicInfo } = user;
            return publicInfo;
        }
        return user;
    }
    async findByEmail(email) {
        return this.userRepository.findOne({ where: { email } });
    }
    async updateProfile(userId, updateProfileDto) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException("Utilisateur non trouvé");
        }
        if (updateProfileDto.email && updateProfileDto.email !== user.email) {
            const existingUser = await this.userRepository.findOne({
                where: { email: updateProfileDto.email },
            });
            if (existingUser) {
                throw new common_1.ConflictException("Cet email est déjà utilisé");
            }
            user.isEmailVerified = false;
        }
        if (updateProfileDto.password) {
            updateProfileDto.password = await bcrypt.hash(updateProfileDto.password, 12);
        }
        Object.assign(user, updateProfileDto);
        const savedUser = await this.userRepository.save(user);
        const { password, ...result } = savedUser;
        return result;
    }
    async update(id, updateUserDto, admin) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new common_1.NotFoundException("Utilisateur non trouvé");
        }
        if (updateUserDto.email && updateUserDto.email !== user.email) {
            const existingUser = await this.userRepository.findOne({
                where: { email: updateUserDto.email },
            });
            if (existingUser) {
                throw new common_1.ConflictException("Cet email est déjà utilisé");
            }
        }
        if (updateUserDto.password) {
            updateUserDto.password = await bcrypt.hash(updateUserDto.password, 12);
        }
        const oldRoles = user.role;
        Object.assign(user, updateUserDto);
        const savedUser = await this.userRepository.save(user);
        if (oldRoles !== savedUser.role) {
            await this.notificationsService.create({
                userId: savedUser.id,
                title: "Changement de rôle",
                message: `Votre rôle a été modifié de ${oldRoles} à ${savedUser.role} par un administrateur.`,
                type: "system",
                relatedId: savedUser.id,
            });
        }
        const { password, ...result } = savedUser;
        return result;
    }
    async updateRole(userId, newRole, admin) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException("Utilisateur non trouvé");
        }
        const oldRoles = user.role;
        user.role = newRole;
        const savedUser = await this.userRepository.save(user);
        await this.notificationsService.create({
            userId: savedUser.id,
            title: "Changement de rôle",
            message: `Votre rôle a été modifié de ${oldRoles} à ${newRole}.`,
            type: "system",
            relatedId: savedUser.id,
        });
        const { password, ...result } = savedUser;
        return result;
    }
    async updateStatus(userId, isActive, admin) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException("Utilisateur non trouvé");
        }
        user.isActive = isActive;
        const savedUser = await this.userRepository.save(user);
        const message = isActive ? "Votre compte a été réactivé." : "Votre compte a été suspendu.";
        await this.notificationsService.create({
            userId: savedUser.id,
            title: "Statut du compte modifié",
            message,
            type: "system",
            relatedId: savedUser.id,
        });
        const { password, ...result } = savedUser;
        return result;
    }
    async search(query, role) {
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
        });
        if (role) {
            queryBuilder.andWhere("user.role = :role", { role });
        }
        return queryBuilder.orderBy("user.firstName", "ASC").limit(20).getMany();
    }
    async remove(id, admin) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new common_1.NotFoundException("Utilisateur non trouvé");
        }
        if (user.role === user_entity_1.UserRole.ADMIN && admin.id !== user.id) {
            throw new common_1.ForbiddenException("Impossible de supprimer un autre administrateur");
        }
        await this.userRepository.remove(user);
    }
    async getUserProperties(userId, currentUser) {
        if (currentUser.id !== userId && currentUser.role !== user_entity_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException("Accès non autorisé");
        }
        return this.propertyRepository.find({
            where: { ownerId: userId },
            relations: ["reviews"],
            order: { createdAt: "DESC" },
        });
    }
    async getUserBookings(userId, currentUser) {
        if (currentUser.id !== userId && currentUser.role !== user_entity_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException("Accès non autorisé");
        }
        return this.bookingRepository.find({
            where: { tenantId: userId },
            relations: ["property"],
            order: { createdAt: "DESC" },
        });
    }
    async getUserReviews(userId) {
        return this.reviewRepository.find({
            where: { authorId: userId, isApproved: true },
            relations: ["property"],
            order: { createdAt: "DESC" },
        });
    }
    async getUserStats(userId) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException("Utilisateur non trouvé");
        }
        const stats = {
            joinDate: user.createdAt,
            role: user.role,
        };
        if (user.role === user_entity_1.UserRole.OWNER) {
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
            ]);
            stats.propertiesCount = propertiesCount;
            stats.totalBookings = totalBookings;
            stats.totalRevenue = Number.parseFloat(totalRevenue?.total) || 0;
        }
        else if (user.role === user_entity_1.UserRole.TENANT) {
            const [bookingsCount, totalSpent, reviewsCount] = await Promise.all([
                this.bookingRepository.count({ where: { tenantId: userId } }),
                this.bookingRepository
                    .createQueryBuilder("booking")
                    .select("SUM(booking.totalPrice)", "total")
                    .where("booking.tenantId = :userId", { userId })
                    .andWhere("booking.status = :status", { status: "confirmed" })
                    .getRawOne(),
                this.reviewRepository.count({ where: { authorId: userId } }),
            ]);
            stats.bookingsCount = bookingsCount;
            stats.totalSpent = Number.parseFloat(totalSpent?.total) || 0;
            stats.reviewsCount = reviewsCount;
        }
        return stats;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(property_entity_1.Property)),
    __param(2, (0, typeorm_1.InjectRepository)(booking_entity_1.Booking)),
    __param(3, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __metadata("design:paramtypes", [Function, Function, Function, Function, notifications_service_1.NotificationsService])
], UsersService);
//# sourceMappingURL=users.service.js.map