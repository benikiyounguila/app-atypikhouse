import { PropertyType } from "../../properties/entities/property.entity";
export declare class CreateEquipmentTypeDto {
    name: string;
    description?: string;
    icon?: string;
    category?: string;
}
export declare class UpdateEquipmentTypeDto {
    name?: string;
    description?: string;
    icon?: string;
    category?: string;
    isActive?: boolean;
}
export declare class CreateDynamicFieldTypeDto {
    name: string;
    fieldType: "text" | "numeric" | "boolean";
    isRequired?: boolean;
    propertyType: PropertyType;
    description?: string;
    displayOrder?: number;
}
export declare class UpdateDynamicFieldTypeDto {
    name?: string;
    fieldType?: "text" | "numeric" | "boolean";
    isRequired?: boolean;
    description?: string;
    displayOrder?: number;
    isActive?: boolean;
}
