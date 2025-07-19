import { PropertyEquipment } from "../../properties/entities/property-equipment.entity";
export declare class EquipmentType {
    id: string;
    name: string;
    description: string;
    icon: string;
    category: string;
    isActive: boolean;
    propertyEquipments: PropertyEquipment[];
    createdAt: Date;
    updatedAt: Date;
}
