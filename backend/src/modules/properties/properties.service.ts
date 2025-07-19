import { Injectable, NotFoundException, ForbiddenException } from "@nestjs/common"
import  { Repository } from "typeorm"
import {  Property, PropertyStatus } from "./entities/property.entity"
import  { CreatePropertyDto, UpdatePropertyDto } from "./dto/property.dto"
import {  User, UserRole } from "../users/entities/user.entity"
import { InjectRepository } from "@nestjs/typeorm"
import { PropertyDynamicField } from "./entities/property-dynamic-field.entity"
import { EquipmentType } from "../admin/entities/equipment-type.entity"
import { DynamicFieldType } from "../admin/entities/dynamic-field-type.entity"
@Injectable()
export class PropertiesService {
  constructor(
    @InjectRepository(Property)
    private propertyRepository: Repository<Property>,
    @InjectRepository(PropertyDynamicField)
    private propertyDynamicFieldRepository: Repository<PropertyDynamicField>,
    @InjectRepository(EquipmentType)
    private equipmentTypeRepository: Repository<EquipmentType>,
    @InjectRepository(DynamicFieldType)
    private dynamicFieldTypeRepository: Repository<DynamicFieldType>,
  ) {}

  async create(createPropertyDto: CreatePropertyDto, owner: User): Promise<Property> {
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

  async findAll(filters?: any): Promise<Property[]> {
    const query = this.propertyRepository
      .createQueryBuilder("property")
      .leftJoinAndSelect("property.owner", "owner")
      .leftJoinAndSelect("property.reviews", "reviews")
      .where("property.status IN (:...statuses)", { statuses: [PropertyStatus.ACTIVE, PropertyStatus.PENDING] })

    if (filters?.type) {
      query.andWhere("property.type = :type", { type: filters.type })
    }

    if (filters?.city) {
      query.andWhere("LOWER(property.city) LIKE LOWER(:city)", {
        city: `%${filters.city}%`,
      })
    }

    if (filters?.maxPrice) {
      query.andWhere("property.pricePerNight <= :maxPrice", {
        maxPrice: filters.maxPrice,
      })
    }

    if (filters?.minGuests) {
      query.andWhere("property.maxGuests >= :minGuests", {
        minGuests: filters.minGuests,
      })
    }

    return query.getMany()
  }

  async findOne(id: string): Promise<Property> {
    const property = await this.propertyRepository.findOne({
      where: { id },
      relations: ["owner", "reviews", "reviews.author", "equipments", "dynamicFields"],
    })

    if (!property) {
      throw new NotFoundException("Property not found")
    }

    return property
  }

  async update(id: string, updatePropertyDto: UpdatePropertyDto, user: User): Promise<Property> {
    const property = await this.findOne(id)

    if (property.ownerId !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException("You can only update your own properties")
    }

    Object.assign(property, updatePropertyDto)
    return this.propertyRepository.save(property)
  }

  async remove(id: string, user: User): Promise<void> {
    const property = await this.findOne(id)

        if (property.ownerId !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException("You can only delete your own properties")
    }

    await this.propertyRepository.remove(property)
  }

  async findByOwner(ownerId: string): Promise<Property[]> {
    return this.propertyRepository.find({
      where: { ownerId },
      relations: ["reviews", "bookings"],
    })
  }

  async updateStatus(id: string, status: PropertyStatus): Promise<Property> {
    const property = await this.findOne(id)
    property.status = status
    return this.propertyRepository.save(property)
  }

  async search(searchParams: any): Promise<Property[]> {
    // Placeholder for search logic
    return this.findAll(searchParams);
  }

  async getAvailability(id: string, startDate: string, endDate: string): Promise<any> {
    // Placeholder for availability logic
    return { available: true, dates: [] };
  }

  async updateAvailability(id: string, availabilityDto: any, user: User): Promise<Property> {
    // Placeholder for update availability logic
    const property = await this.findOne(id);
    return property;
  }

  async uploadImages(id: string, files: Express.Multer.File[], user: User): Promise<Property> {
    // Placeholder for upload images logic
    const property = await this.findOne(id);
    return property;
  }
}
