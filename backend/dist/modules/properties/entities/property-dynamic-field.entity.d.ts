import { Property } from "./property.entity";
import { DynamicFieldType } from "../../admin/entities/dynamic-field-type.entity";
export declare class PropertyDynamicField {
    id: string;
    property: Property;
    propertyId: string;
    fieldType: DynamicFieldType;
    fieldTypeId: string;
    value: string;
    createdAt: Date;
    updatedAt: Date;
}
