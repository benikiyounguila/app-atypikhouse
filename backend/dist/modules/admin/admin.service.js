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
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const user_entity_1 = require("../users/entities/user.entity");
const property_entity_1 = require("../properties/entities/property.entity");
const booking_entity_1 = require("../bookings/entities/booking.entity");
const equipment_type_entity_1 = require("./entities/equipment-type.entity");
const dynamic_field_type_entity_1 = require("./entities/dynamic-field-type.entity");
const notifications_service_1 = require("../notifications/notifications.service");
const typeorm_1 = require("@nestjs/typeorm");
let AdminService = class AdminService {
    constructor(userRepository, propertyRepository, bookingRepository, equipmentTypeRepository, dynamicFieldTypeRepository, notificationsService) {
        this.userRepository = userRepository;
        this.propertyRepository = propertyRepository;
        this.bookingRepository = bookingRepository;
        this.equipmentTypeRepository = equipmentTypeRepository;
        this.dynamicFieldTypeRepository = dynamicFieldTypeRepository;
        this.notificationsService = notificationsService;
    }
    async getAllUsers(page, limit, role) {
        const query = this.userRepository.createQueryBuilder("user");
        if (role) {
            query.where(":role = ANY(user.roles)", { role });
        }
        const [users, total] = await query
            .orderBy("user.createdAt", "DESC")
            .skip((page - 1) * limit)
            .take(limit)
            .getManyAndCount();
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
        };
    }
    async updateUserRole(userId, newRole, admin) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException("Utilisateur non trouvé");
        }
        const oldRoles = user.role;
        user.role = newRole;
        await this.userRepository.save(user);
        await this.notificationsService.create({
            userId: user.id,
            title: "Changement de rôle",
            message: `Votre rôle a été modifié de ${oldRoles} à ${newRole}`,
            type: "system",
            relatedId: user.id,
        });
        return user;
    }
    async updateUserStatus(userId, isActive, admin) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException("Utilisateur non trouvé");
        }
        user.isActive = isActive;
        await this.userRepository.save(user);
        const message = isActive ? "Votre compte a été réactivé" : "Votre compte a été suspendu";
        await this.notificationsService.create({
            userId: user.id,
            title: "Statut du compte",
            message,
            type: "system",
            relatedId: user.id,
        });
        return user;
    }
    async getAllProperties(page, limit, status) {
        const query = this.propertyRepository.createQueryBuilder("property").leftJoinAndSelect("property.owner", "owner");
        if (status) {
            query.where("property.status = :status", { status });
        }
        const [properties, total] = await query
            .orderBy("property.createdAt", "DESC")
            .skip((page - 1) * limit)
            .take(limit)
            .getManyAndCount();
        return {
            properties,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    }
    async updatePropertyStatus(propertyId, status, reason, admin) {
        const property = await this.propertyRepository.findOne({
            where: { id: propertyId },
            relations: ["owner"],
        });
        if (!property) {
            throw new common_1.NotFoundException("Propriété non trouvée");
        }
        property.status = status;
        await this.propertyRepository.save(property);
        let message = `Le statut de votre propriété "${property.title}" a été modifié: ${status}`;
        if (reason) {
            message += `. Raison: ${reason}`;
        }
        await this.notificationsService.create({
            userId: property.ownerId,
            title: "Statut de propriété modifié",
            message,
            type: "property",
            relatedId: property.id,
        });
        return property;
    }
    async getAllEquipmentTypes() {
        return this.equipmentTypeRepository.find({
            order: { category: "ASC", name: "ASC" },
        });
    }
    async createEquipmentType(createEquipmentTypeDto, admin) {
        const equipmentType = this.equipmentTypeRepository.create(createEquipmentTypeDto);
        const savedEquipmentType = await this.equipmentTypeRepository.save(equipmentType);
        await this.notifyOwnersAboutEquipmentChange("Nouvel équipement disponible", savedEquipmentType.name, "added");
        return savedEquipmentType;
    }
    async updateEquipmentType(id, updateEquipmentTypeDto, admin) {
        const equipmentType = await this.equipmentTypeRepository.findOne({ where: { id } });
        if (!equipmentType) {
            throw new common_1.NotFoundException("Type d'équipement non trouvé");
        }
        const oldName = equipmentType.name;
        Object.assign(equipmentType, updateEquipmentTypeDto);
        const savedEquipmentType = await this.equipmentTypeRepository.save(equipmentType);
        await this.notifyOwnersAboutEquipmentChange("Équipement modifié", `${oldName} → ${savedEquipmentType.name}`, "modified");
        return savedEquipmentType;
    }
    async deleteEquipmentType(id, admin) {
        const equipmentType = await this.equipmentTypeRepository.findOne({ where: { id } });
        if (!equipmentType) {
            throw new common_1.NotFoundException("Type d'équipement non trouvé");
        }
        await this.equipmentTypeRepository.remove(equipmentType);
        await this.notifyOwnersAboutEquipmentChange("Équipement supprimé", equipmentType.name, "removed");
    }
    async getAllDynamicFieldTypes(propertyType) {
        const query = this.dynamicFieldTypeRepository.createQueryBuilder("field");
        if (propertyType) {
            query.where("field.propertyType = :propertyType", { propertyType });
        }
        return query.orderBy("field.propertyType", "ASC").addOrderBy("field.displayOrder", "ASC").getMany();
    }
    async createDynamicFieldType(createDynamicFieldTypeDto, admin) {
        const fieldType = this.dynamicFieldTypeRepository.create(createDynamicFieldTypeDto);
        const savedFieldType = await this.dynamicFieldTypeRepository.save(fieldType);
        await this.notifyOwnersAboutDynamicFieldChange("Nouvelle propriété disponible", savedFieldType.name, savedFieldType.propertyType, "added");
        return savedFieldType;
    }
    async updateDynamicFieldType(id, updateDynamicFieldTypeDto, admin) {
        const fieldType = await this.dynamicFieldTypeRepository.findOne({ where: { id } });
        if (!fieldType) {
            throw new common_1.NotFoundException("Type de champ dynamique non trouvé");
        }
        const oldName = fieldType.name;
        Object.assign(fieldType, updateDynamicFieldTypeDto);
        const savedFieldType = await this.dynamicFieldTypeRepository.save(fieldType);
        await this.notifyOwnersAboutDynamicFieldChange("Propriété modifiée", `${oldName} → ${savedFieldType.name}`, savedFieldType.propertyType, "modified");
        return savedFieldType;
    }
    async deleteDynamicFieldType(id, admin) {
        const fieldType = await this.dynamicFieldTypeRepository.findOne({ where: { id } });
        if (!fieldType) {
            throw new common_1.NotFoundException("Type de champ dynamique non trouvé");
        }
        await this.dynamicFieldTypeRepository.remove(fieldType);
        await this.notifyOwnersAboutDynamicFieldChange("Propriété supprimée", fieldType.name, fieldType.propertyType, "removed");
    }
    async getDashboardStats(user) {
        if (user.role === user_entity_1.UserRole.ADMIN) {
            const [totalUsers, totalProperties, totalBookings, pendingProperties, pendingReviews] = await Promise.all([
                this.userRepository.count(),
                this.propertyRepository.count(),
                this.bookingRepository.count(),
                this.propertyRepository.count({ where: { status: property_entity_1.PropertyStatus.PENDING } }),
                0,
            ]);
            const revenueResult = await this.bookingRepository
                .createQueryBuilder("booking")
                .select("SUM(booking.totalPrice)", "totalRevenue")
                .where("booking.status = :status", { status: booking_entity_1.BookingStatus.CONFIRMED })
                .getRawOne();
            return {
                totalUsers,
                totalProperties,
                totalBookings,
                pendingProperties,
                pendingReviews,
                totalRevenue: Number.parseFloat(revenueResult.totalRevenue) || 0,
            };
        }
        else if (user.role === user_entity_1.UserRole.OWNER) {
            const [ownerProperties, ownerBookings, pendingOwnerBookings, ownerRevenueResult] = await Promise.all([
                this.propertyRepository.count({ where: { ownerId: user.id } }),
                this.bookingRepository.count({ where: { property: { ownerId: user.id } } }),
                this.bookingRepository.count({ where: { property: { ownerId: user.id }, status: booking_entity_1.BookingStatus.PENDING } }),
                this.bookingRepository
                    .createQueryBuilder("booking")
                    .select("SUM(booking.totalPrice)", "totalRevenue")
                    .leftJoin("booking.property", "property")
                    .where("property.ownerId = :ownerId", { ownerId: user.id })
                    .andWhere("booking.status = :status", { status: booking_entity_1.BookingStatus.CONFIRMED })
                    .getRawOne(),
            ]);
            return {
                ownerProperties,
                ownerBookings,
                pendingOwnerBookings,
                ownerRevenue: Number.parseFloat(ownerRevenueResult.totalRevenue) || 0,
            };
        }
        else if (user.role === user_entity_1.UserRole.TENANT) {
            const [tenantBookings, pendingTenantBookings, confirmedTenantBookings] = await Promise.all([
                this.bookingRepository.count({ where: { tenantId: user.id } }),
                this.bookingRepository.count({ where: { tenantId: user.id, status: booking_entity_1.BookingStatus.PENDING } }),
                this.bookingRepository.count({ where: { tenantId: user.id, status: booking_entity_1.BookingStatus.CONFIRMED } }),
            ]);
            return {
                tenantBookings,
                pendingTenantBookings,
                confirmedTenantBookings,
            };
        }
        return {};
    }
    async getBookingReports(startDate, endDate) {
        const bookings = await this.bookingRepository
            .createQueryBuilder("booking")
            .leftJoinAndSelect("booking.property", "property")
            .leftJoinAndSelect("booking.tenant", "tenant")
            .where("booking.createdAt BETWEEN :startDate AND :endDate", { startDate, endDate })
            .orderBy("booking.createdAt", "DESC")
            .getMany();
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
            .getRawOne();
        return { bookings, stats };
    }
    async getRevenueReports(startDate, endDate) {
        const revenueByMonth = await this.bookingRepository
            .createQueryBuilder("booking")
            .select([
            "DATE_FORMAT(booking.createdAt, '%Y-%m') as month",
            "SUM(booking.totalPrice) as revenue",
            "COUNT(*) as bookingCount",
        ])
            .where("booking.createdAt BETWEEN :startDate AND :endDate", { startDate, endDate })
            .andWhere("booking.status = :status", { status: booking_entity_1.BookingStatus.CONFIRMED })
            .groupBy("DATE_FORMAT(booking.createdAt, '%Y-%m')")
            .orderBy("month", "ASC")
            .getRawMany();
        const revenueByPropertyType = await this.bookingRepository
            .createQueryBuilder("booking")
            .leftJoin("booking.property", "property")
            .select(["property.type as propertyType", "SUM(booking.totalPrice) as revenue", "COUNT(*) as bookingCount"])
            .where("booking.createdAt BETWEEN :startDate AND :endDate", { startDate, endDate })
            .andWhere("booking.status = :status", { status: booking_entity_1.BookingStatus.CONFIRMED })
            .groupBy("property.type")
            .getRawMany();
        return { revenueByMonth, revenueByPropertyType };
    }
    async notifyOwnersAboutEquipmentChange(title, equipmentName, action) {
        const owners = await this.userRepository.find({ where: { role: user_entity_1.UserRole.OWNER } });
        const notifications = owners.map((owner) => ({
            userId: owner.id,
            title,
            message: `L'équipement "${equipmentName}" a été ${action === "added" ? "ajouté" : action === "modified" ? "modifié" : "supprimé"}`,
            type: "system",
            relatedId: null,
        }));
        await Promise.all(notifications.map((notification) => this.notificationsService.create(notification)));
    }
    async notifyOwnersAboutDynamicFieldChange(title, fieldName, propertyType, action) {
        const owners = await this.userRepository
            .createQueryBuilder("user")
            .leftJoin("user.properties", "property")
            .where(":role = ANY(user.roles)", { role: user_entity_1.UserRole.OWNER })
            .andWhere("property.type = :propertyType", { propertyType })
            .getMany();
        const notifications = owners.map((owner) => ({
            userId: owner.id,
            title,
            message: `La propriété "${fieldName}" pour les ${propertyType} a été ${action === "added" ? "ajoutée" : action === "modified" ? "modifiée" : "supprimée"}`,
            type: "property",
            relatedId: null,
        }));
        await Promise.all(notifications.map((notification) => this.notificationsService.create(notification)));
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(property_entity_1.Property)),
    __param(2, (0, typeorm_1.InjectRepository)(booking_entity_1.Booking)),
    __param(3, (0, typeorm_1.InjectRepository)(equipment_type_entity_1.EquipmentType)),
    __param(4, (0, typeorm_1.InjectRepository)(dynamic_field_type_entity_1.DynamicFieldType)),
    __metadata("design:paramtypes", [Function, Function, Function, Function, Function, notifications_service_1.NotificationsService])
], AdminService);
//# sourceMappingURL=admin.service.js.map