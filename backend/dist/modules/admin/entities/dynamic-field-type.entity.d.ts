import { PropertyDynamicField } from "../../properties/entities/property-dynamic-field.entity";
import { PropertyType } from "../../properties/enums/property-type.enum";
export declare class DynamicFieldType {
    id: string;
    name: string;
    fieldType: "text" | "numeric" | "boolean";
    isRequired: boolean;
    propertyType: PropertyType;
    description: string;
    options: string;
    validation: string;
    displayOrder: number;
    isActive: boolean;
    propertyDynamicFields: PropertyDynamicField[];
    createdAt: Date;
    updatedAt: Date;
}
