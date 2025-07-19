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
exports.PropertiesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const property_entity_1 = require("./entities/property.entity");
const user_entity_1 = require("../users/entities/user.entity");
const typeorm_2 = require("@nestjs/typeorm");
const property_dynamic_field_entity_1 = require("./entities/property-dynamic-field.entity");
const equipment_type_entity_1 = require("../admin/entities/equipment-type.entity");
const dynamic_field_type_entity_1 = require("../admin/entities/dynamic-field-type.entity");
let PropertiesService = class PropertiesService {
    constructor(propertyRepository, propertyDynamicFieldRepository, equipmentTypeRepository, dynamicFieldTypeRepository) {
        this.propertyRepository = propertyRepository;
        this.propertyDynamicFieldRepository = propertyDynamicFieldRepository;
        this.equipmentTypeRepository = equipmentTypeRepository;
        this.dynamicFieldTypeRepository = dynamicFieldTypeRepository;
    }
    async create(createPropertyDto, owner) {
        const property = this.propertyRepository.create({
            ...createPropertyDto,
            owner,
            ownerId: owner.id,
            dynamicFields: createPropertyDto.dynamicFields?.map(df => ({
                fieldTypeId: df.fieldTypeId,
                value: String(df.value),
            })) || [],
        });
        return this.propertyRepository.save(property);
    }
    async findAll(filters) {
        const query = this.propertyRepository
            .createQueryBuilder("property")
            .leftJoinAndSelect("property.owner", "owner")
            .leftJoinAndSelect("property.reviews", "reviews")
            .where("property.status IN (:...statuses)", { statuses: [property_entity_1.PropertyStatus.ACTIVE, property_entity_1.PropertyStatus.PENDING] });
        if (filters?.type) {
            query.andWhere("property.type = :type", { type: filters.type });
        }
        if (filters?.city) {
            query.andWhere("LOWER(property.city) LIKE LOWER(:city)", {
                city: `%${filters.city}%`,
            });
        }
        if (filters?.maxPrice) {
            query.andWhere("property.pricePerNight <= :maxPrice", {
                maxPrice: filters.maxPrice,
            });
        }
        if (filters?.minGuests) {
            query.andWhere("property.maxGuests >= :minGuests", {
                minGuests: filters.minGuests,
            });
        }
        return query.getMany();
    }
    async findOne(id) {
        const property = await this.propertyRepository.findOne({
            where: { id },
            relations: ["owner", "reviews", "reviews.author", "equipments", "dynamicFields"],
        });
        if (!property) {
            throw new common_1.NotFoundException("Property not found");
        }
        return property;
    }
    async update(id, updatePropertyDto, user) {
        const property = await this.findOne(id);
        if (property.ownerId !== user.id && user.role !== user_entity_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException("You can only update your own properties");
        }
        Object.assign(property, updatePropertyDto);
        return this.propertyRepository.save(property);
    }
    async remove(id, user) {
        const property = await this.findOne(id);
        if (property.ownerId !== user.id && user.role !== user_entity_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException("You can only delete your own properties");
        }
        await this.propertyRepository.remove(property);
    }
    async findByOwner(ownerId) {
        return this.propertyRepository.find({
            where: { ownerId },
            relations: ["reviews", "bookings"],
        });
    }
    async updateStatus(id, status) {
        const property = await this.findOne(id);
        property.status = status;
        return this.propertyRepository.save(property);
    }
    async search(searchParams) {
        return this.findAll(searchParams);
    }
    async getAvailability(id, startDate, endDate) {
        return { available: true, dates: [] };
    }
    async updateAvailability(id, availabilityDto, user) {
        const property = await this.findOne(id);
        return property;
    }
    async uploadImages(id, files, user) {
        const property = await this.findOne(id);
        return property;
    }
};
exports.PropertiesService = PropertiesService;
exports.PropertiesService = PropertiesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(property_entity_1.Property)),
    __param(1, (0, typeorm_2.InjectRepository)(property_dynamic_field_entity_1.PropertyDynamicField)),
    __param(2, (0, typeorm_2.InjectRepository)(equipment_type_entity_1.EquipmentType)),
    __param(3, (0, typeorm_2.InjectRepository)(dynamic_field_type_entity_1.DynamicFieldType)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository,
        typeorm_1.Repository,
        typeorm_1.Repository])
], PropertiesService);
//# sourceMappingURL=properties.service.js.map