import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm"
import { PropertyEquipment } from "../../properties/entities/property-equipment.entity"

@Entity("equipment_types")
export class EquipmentType {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ length: 100, unique: true })
  name: string

  @Column("text", { nullable: true })
  description: string

  @Column({ length: 50, nullable: true })
  icon: string

  @Column({ length: 50, nullable: true })
  category: string

  @Column({ default: true })
  isActive: boolean

  @OneToMany(
    () => PropertyEquipment,
    (propertyEquipment) => propertyEquipment.equipmentType,
  )
  propertyEquipments: PropertyEquipment[]

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
