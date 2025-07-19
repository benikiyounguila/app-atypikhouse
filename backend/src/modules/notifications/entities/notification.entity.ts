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

@Entity("notifications")
export class Notification {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ length: 255 })
  title: string

  @Column("text")
  message: string

  @Column({
    type: "enum",
    enum: ["booking", "payment", "review", "system", "property", "user"],
  })
  type: "booking" | "payment" | "review" | "system" | "property" | "user"

  @Column("uuid", { nullable: true })
  relatedId: string

  @Column({ default: false })
  isRead: boolean

  @Column({ default: false })
  isEmailSent: boolean

  @ManyToOne(() => User)
  @JoinColumn({ name: "userId" })
  user: User

  @Column("uuid")
  userId: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
