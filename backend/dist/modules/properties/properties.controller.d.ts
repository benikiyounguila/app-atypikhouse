import { PropertiesService } from "./properties.service";
import type { CreatePropertyDto, UpdatePropertyDto } from "./dto/property.dto";
export declare class PropertiesController {
    private readonly propertiesService;
    constructor(propertiesService: PropertiesService);
    create(createPropertyDto: CreatePropertyDto, req: any): Promise<import("./entities/property.entity").Property>;
    findAll(filters: any): Promise<import("./entities/property.entity").Property[]>;
    findMyProperties(req: any): Promise<import("./entities/property.entity").Property[]>;
    search(searchParams: any): Promise<import("./entities/property.entity").Property[]>;
    findOne(id: string): Promise<import("./entities/property.entity").Property>;
    getAvailability(id: string, startDate: string, endDate: string): Promise<any>;
    updateAvailability(id: string, availabilityDto: any, req: any): Promise<import("./entities/property.entity").Property>;
    uploadImages(id: string, files: Express.Multer.File[], req: any): Promise<import("./entities/property.entity").Property>;
    update(id: string, updatePropertyDto: UpdatePropertyDto, req: any): Promise<import("./entities/property.entity").Property>;
    remove(id: string, req: any): Promise<void>;
}
