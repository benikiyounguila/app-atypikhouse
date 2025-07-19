import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm"
import { Exclude } from "class-transformer"
import { Property } from "../../properties/entities/property.entity"
import { Booking } from "../../bookings/entities/booking.entity"
import { Review } from "../../reviews/entities/review.entity"

export enum UserRole {
  TENANT = "tenant",
  OWNER = "owner",
  ADMIN = "admin",
  MODERATOR = "moderator",
}

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ length: 50 })
  firstName: string

  @Column({ length: 50 })
  lastName: string

  @Column({ unique: true })
  email: string

  @Column()
  @Exclude()
  password: string

  @Column({ nullable: true })
  phone: string

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.TENANT,
  })
  role: UserRole

  @Column({ default: true })
  isActive: boolean

  @Column({ default: false })
  isEmailVerified: boolean

  @Column({ nullable: true })
  avatar: string

  @OneToMany(
    () => Property,
    (property) => property.owner,
  )
  properties: Property[]

  @OneToMany(
    () => Booking,
    (booking) => booking.tenant,
  )
  bookings: Booking[]

  @OneToMany(
    () => Review,
    (review) => review.author,
  )
  reviews: Review[]

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
