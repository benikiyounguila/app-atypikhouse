import { Repository } from "typeorm";
import { Property, PropertyStatus } from "./entities/property.entity";
import { CreatePropertyDto, UpdatePropertyDto } from "./dto/property.dto";
import { User } from "../users/entities/user.entity";
import { PropertyDynamicField } from "./entities/property-dynamic-field.entity";
import { EquipmentType } from "../admin/entities/equipment-type.entity";
import { DynamicFieldType } from "../admin/entities/dynamic-field-type.entity";
export declare class PropertiesService {
    private propertyRepository;
    private propertyDynamicFieldRepository;
    private equipmentTypeRepository;
    private dynamicFieldTypeRepository;
    constructor(propertyRepository: Repository<Property>, propertyDynamicFieldRepository: Repository<PropertyDynamicField>, equipmentTypeRepository: Repository<EquipmentType>, dynamicFieldTypeRepository: Repository<DynamicFieldType>);
    create(createPropertyDto: CreatePropertyDto, owner: User): Promise<Property>;
    findAll(filters?: any): Promise<Property[]>;
    findOne(id: string): Promise<Property>;
    update(id: string, updatePropertyDto: UpdatePropertyDto, user: User): Promise<Property>;
    remove(id: string, user: User): Promise<void>;
    findByOwner(ownerId: string): Promise<Property[]>;
    updateStatus(id: string, status: PropertyStatus): Promise<Property>;
    search(searchParams: any): Promise<Property[]>;
    getAvailability(id: string, startDate: string, endDate: string): Promise<any>;
    updateAvailability(id: string, availabilityDto: any, user: User): Promise<Property>;
    uploadImages(id: string, files: Express.Multer.File[], user: User): Promise<Property>;
}
