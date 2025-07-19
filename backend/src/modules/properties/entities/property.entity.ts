import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from "typeorm"
import { User } from "../../users/entities/user.entity"
import { Booking } from "../../bookings/entities/booking.entity"
import { Review } from "../../reviews/entities/review.entity"
import { PropertyEquipment } from "./property-equipment.entity"
import { PropertyDynamicField } from "./property-dynamic-field.entity"

export enum PropertyType {
  TREEHOUSE = "treehouse",
  YURT = "yurt",
  CABIN = "cabin",
  DOME = "dome",
  CONTAINER = "container",
  CAVE = "cave",
  BOAT = "boat",
  OTHER = "other",
}

export enum PropertyStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  PENDING = "pending",
  REJECTED = "rejected",
}

@Entity("properties")
export class Property {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ length: 100 })
  title: string

  @Column("text")
  description: string

  @Column({
    type: "enum",
    enum: PropertyType,
  })
  type: PropertyType

  @Column("decimal", { precision: 10, scale: 2 })
  pricePerNight: number

  @Column("int")
  maxGuests: number

  @Column("int")
  bedrooms: number

  @Column("int")
  bathrooms: number

  @Column("simple-array")
  images: string[]

  @Column("text")
  address: string

  @Column({ length: 100 })
  city: string

  @Column({ length: 10 })
  postalCode: string

  @Column({ length: 100 })
  country: string

  @Column("decimal", { precision: 10, scale: 8 })
  latitude: number

  @Column("decimal", { precision: 11, scale: 8 })
  longitude: number

  @Column({
    type: "enum",
    enum: PropertyStatus,
    default: PropertyStatus.PENDING,
  })
  status: PropertyStatus

  @Column({ default: true })
  isAvailable: boolean

  @ManyToOne(
    () => User,
    (user) => user.properties,
  )
  @JoinColumn({ name: "ownerId" })
  owner: User

  @Column("uuid")
  ownerId: string

  @OneToMany(
    () => Booking,
    (booking) => booking.property,
  )
  bookings: Booking[]

  @OneToMany(
    () => Review,
    (review) => review.property,
  )
  reviews: Review[]

  @OneToMany(
    () => PropertyEquipment,
    (equipment) => equipment.property,
  )
  equipments: PropertyEquipment[]

  @OneToMany(
    () => PropertyDynamicField,
    (field) => field.property,
  )
  dynamicFields: PropertyDynamicField[]

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
