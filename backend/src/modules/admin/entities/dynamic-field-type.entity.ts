import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm"
import { PropertyDynamicField } from "../../properties/entities/property-dynamic-field.entity"
import { PropertyType } from "../../properties/enums/property-type.enum"

@Entity("dynamic_field_types")
export class DynamicFieldType {
  @PrimaryGeneratedColumn("uuid") 
  id: string

  @Column({ length: 100 })
  name: string

  @Column({
    type: "enum",
    enum: ["text", "numeric", "boolean"],
  })
  fieldType: "text" | "numeric" | "boolean"

  @Column({ default: false })
  isRequired: boolean

  @Column({
    type: "enum",
    enum: PropertyType,
  })
  propertyType: PropertyType

  @Column("text", { nullable: true })
  description: string

  @Column("text", { nullable: true })
  options: string // JSON for select options

  @Column("text", { nullable: true })
  validation: string // JSON for validation rules

  @Column("int", { default: 0 })
  displayOrder: number

  @Column({ default: true })
  isActive: boolean

  @OneToMany(
    () => PropertyDynamicField,
    (propertyDynamicField) => propertyDynamicField.fieldType,
  )
  propertyDynamicFields: PropertyDynamicField[]

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
