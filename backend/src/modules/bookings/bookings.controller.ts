import { Controller, Get, Post, Patch, Param, Delete, UseGuards, Request, Query, Body } from "@nestjs/common"
import { CreateBookingDto, UpdateBookingDto } from "./dto/booking.dto"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"
import { RolesGuard } from "../auth/guards/roles.guard"
import { Roles } from "../../common/decorators/roles.decorator"
import { UserRole } from "../users/entities/user.entity"
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger"
import { BookingsService } from "./bookings.service"
import { ValidationPipe } from "@nestjs/common"

@ApiTags("bookings")
@Controller("bookings")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(
    @Body() createBookingDto: CreateBookingDto,
    @Request() req
  ) {
    return this.bookingsService.create(createBookingDto, req.user);
  }

  @Get()
  findAll(@Request() req, @Query("status") status?: string) {
    return this.bookingsService.findAll(req.user, status)
  }

  @Get("history")
  getBookingHistory(@Request() req) {
    return this.bookingsService.getBookingHistory(req.user.id)
  }

  @Get("property/:propertyId")
  @UseGuards(RolesGuard)
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  findByProperty(@Param("propertyId") propertyId: string, @Request() req) {
    return this.bookingsService.findByProperty(propertyId, req.user)
  }

  @Get("property/:propertyId/confirmed")
  getConfirmedBookingsByProperty(@Param("propertyId") propertyId: string) {
    return this.bookingsService.findConfirmedBookingsByProperty(propertyId)
  }

  @Get(":id")
  findOne(@Param("id") id: string, @Request() req) {
    return this.bookingsService.findOne(id, req.user)
  }

  @Patch(":id")
  update(@Param("id") id: string, updateBookingDto: UpdateBookingDto, @Request() req) {
    return this.bookingsService.update(id, updateBookingDto, req.user)
  }

  @Patch(":id/cancel")
  cancel(@Param("id") id: string, cancelDto: { reason?: string }, @Request() req) {
    return this.bookingsService.cancel(id, req.user, cancelDto.reason)
  }

  @Patch(":id/confirm")
  @UseGuards(RolesGuard)
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  confirm(@Param("id") id: string, @Request() req) {
    return this.bookingsService.confirmBooking(id, req.user)
  }

  @Delete(":id")
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  remove(@Param("id") id: string) {
    return this.bookingsService.remove(id)
  }
}
