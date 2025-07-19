import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm"
import { Property } from "./property.entity"
import { DynamicFieldType } from "../../admin/entities/dynamic-field-type.entity"
import { PropertyType } from "../enums/property-type.enum"

@Entity("property_dynamic_fields")
export class PropertyDynamicField {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @ManyToOne(
    () => Property,
    (property) => property.dynamicFields,
    { onDelete: "CASCADE" },
  )
  @JoinColumn({ name: "propertyId" })
  property: Property

  @Column("uuid")
  propertyId: string

  @ManyToOne(
    () => DynamicFieldType,
    (fieldType) => fieldType.propertyDynamicFields,
    { onDelete: "CASCADE" },
  )
  @JoinColumn({ name: "fieldTypeId" })
  fieldType: DynamicFieldType

  

  
  @Column("uuid")
  fieldTypeId: string

  @Column("text", { nullable: true })
  value: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
