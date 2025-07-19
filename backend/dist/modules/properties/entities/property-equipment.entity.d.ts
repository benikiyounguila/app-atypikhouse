import { Property } from "./property.entity";
import { EquipmentType } from "../../admin/entities/equipment-type.entity";
export declare class PropertyEquipment {
    id: string;
    property: Property;
    propertyId: string;
    equipmentType: EquipmentType;
    equipmentTypeId: string;
    createdAt: Date;
}
