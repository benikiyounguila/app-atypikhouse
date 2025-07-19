import { Injectable, NotFoundException, ForbiddenException } from "@nestjs/common"
import type { Repository } from "typeorm"
import { type Property, PropertyStatus } from "./entities/property.entity"
import type { CreatePropertyDto, UpdatePropertyDto } from "./dto/property.dto"
import { type User, UserRole } from "../users/entities/user.entity"

@Injectable()
export class PropertiesService {
  constructor(private propertyRepository: Repository<Property>) {}

  async create(createPropertyDto: CreatePropertyDto, owner: User): Promise<Property> {
    const property = this.propertyRepository.create({
      ...createPropertyDto,
      owner,
      ownerId: owner.id,
    })

    return this.propertyRepository.save(property)
  }

  async findAll(filters?: any): Promise<Property[]> {
    const query = this.propertyRepository
      .createQueryBuilder("property")
      .leftJoinAndSelect("property.owner", "owner")
      .leftJoinAndSelect("property.reviews", "reviews")
      .where("property.status = :status", { status: PropertyStatus.ACTIVE })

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
}
