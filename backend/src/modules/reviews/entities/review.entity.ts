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
import { Booking } from "../../bookings/entities/booking.entity"

@Entity("reviews")
export class Review {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column("int")
  rating: number

  @Column("text")
  comment: string

  @Column({ default: false })
  isModerated: boolean

  @Column({ default: true })
  isApproved: boolean

  @ManyToOne(
    () => User,
    (user) => user.reviews,
  )
  @JoinColumn({ name: "authorId" })
  author: User

  @Column("uuid")
  authorId: string

  @ManyToOne(
    () => Property,
    (property) => property.reviews,
  )
  @JoinColumn({ name: "propertyId" })
  property: Property

  @Column("uuid")
  propertyId: string

  @ManyToOne(() => Booking, { nullable: true })
  @JoinColumn({ name: "bookingId" })
  booking: Booking

  @Column("uuid", { nullable: true })
  bookingId: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
