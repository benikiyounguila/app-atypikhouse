import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { ReviewsService } from "./reviews.service"
import { ReviewsController } from "./reviews.controller"
import { Review } from "./entities/review.entity"
import { BookingsModule } from "../bookings/bookings.module"
import { NotificationsModule } from "../notifications/notifications.module"
import { Booking } from "../bookings/entities/booking.entity"

@Module({
  imports: [TypeOrmModule.forFeature([Review, Booking]), BookingsModule, NotificationsModule],
  controllers: [ReviewsController],
  providers: [ReviewsService],
  exports: [ReviewsService],
})
export class ReviewsModule {}
