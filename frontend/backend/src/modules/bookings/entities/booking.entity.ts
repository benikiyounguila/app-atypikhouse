import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm"
import { User } from "../../users/entities/user.entity"
import { Property } from "../../properties/entities/property.entity"

export enum BookingStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  CANCELLED = "cancelled",
  COMPLETED = "completed",
}

@Entity("bookings")
export class Booking {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column("date")
  checkInDate: Date

  @Column("date")
  checkOutDate: Date

  @Column("int")
  numberOfGuests: number

  @Column("decimal", { precision: 10, scale: 2 })
  totalPrice: number

  @Column({
    type: "enum",
    enum: BookingStatus,
    default: BookingStatus.PENDING,
  })
  status: BookingStatus

  @Column("text", { nullable: true })
  specialRequests: string

  @ManyToOne(
    () => User,
    (user) => user.bookings,
  )
  @JoinColumn({ name: "tenantId" })
  tenant: User

  @Column("uuid")
  tenantId: string

  @ManyToOne(
    () => Property,
    (property) => property.bookings,
  )
  @JoinColumn({ name: "propertyId" })
  property: Property

  @Column("uuid")
  propertyId: string

  @Column({ nullable: true })
  paymentIntentId: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
