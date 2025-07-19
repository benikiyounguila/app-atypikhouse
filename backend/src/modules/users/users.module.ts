import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { UsersService } from "./users.service"
import { UsersController } from "./users.controller"
import { User } from "./entities/user.entity"
import { Property } from "../properties/entities/property.entity"
import { Booking } from "../bookings/entities/booking.entity"
import { Review } from "../reviews/entities/review.entity"
import { NotificationsModule } from "../notifications/notifications.module"

@Module({
  imports: [TypeOrmModule.forFeature([User, Property, Booking, Review]), NotificationsModule],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
