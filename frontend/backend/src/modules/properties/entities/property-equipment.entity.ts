import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm"
import { Property } from "./property.entity"
import { EquipmentType } from "../../admin/entities/equipment-type.entity"

@Entity("property_equipments")
export class PropertyEquipment {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @ManyToOne(
    () => Property,
    (property) => property.equipments,
    { onDelete: "CASCADE" },
  )
  @JoinColumn({ name: "propertyId" })
  property: Property

  @Column("uuid")
  propertyId: string

  @ManyToOne(
    () => EquipmentType,
    (equipmentType) => equipmentType.propertyEquipments,
    { onDelete: "CASCADE" },
  )
  @JoinColumn({ name: "equipmentTypeId" })
  equipmentType: EquipmentType

  @Column("uuid")
  equipmentTypeId: string

  @CreateDateColumn()
  createdAt: Date
}
