import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from "@nestjs/common"
import type { Repository } from "typeorm"
import { type Booking, BookingStatus } from "./entities/booking.entity"
import type { CreateBookingDto, UpdateBookingDto } from "./dto/booking.dto"
import { type User, UserRole } from "../users/entities/user.entity"
import type { PropertiesService } from "../properties/properties.service"
import type { NotificationsService } from "../notifications/notifications.service"
import { Between } from "typeorm"

@Injectable()
export class BookingsService {
  constructor(
    private bookingRepository: Repository<Booking>,
    private propertiesService: PropertiesService,
    private notificationsService: NotificationsService,
  ) {}

  async create(createBookingDto: CreateBookingDto, tenant: User): Promise<Booking> {
    const property = await this.propertiesService.findOne(createBookingDto.propertyId)

    if (!property.isAvailable) {
      throw new BadRequestException("Property is not available")
    }

    // Check for overlapping bookings
    const overlappingBookings = await this.bookingRepository.find({
      where: {
        propertyId: createBookingDto.propertyId,
        status: BookingStatus.CONFIRMED,
        checkInDate: Between(createBookingDto.checkInDate, createBookingDto.checkOutDate),
      },
    })

    if (overlappingBookings.length > 0) {
      throw new BadRequestException("Property is already booked for these dates")
    }

    // Calculate total price
    const checkIn = new Date(createBookingDto.checkInDate)
    const checkOut = new Date(createBookingDto.checkOutDate)
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
    const totalPrice = nights * property.pricePerNight

    const booking = this.bookingRepository.create({
      ...createBookingDto,
      tenant,
      tenantId: tenant.id,
      totalPrice,
    })

    const savedBooking = await this.bookingRepository.save(booking)

    // Send notification to property owner
    await this.notificationsService.create({
      userId: property.ownerId,
      title: "Nouvelle réservation",
      message: `Vous avez reçu une nouvelle réservation pour ${property.title}`,
      type: "booking",
      relatedId: savedBooking.id,
    })

    return savedBooking
  }

  async findAll(user: User): Promise<Booking[]> {
    const query = this.bookingRepository
      .createQueryBuilder("booking")
      .leftJoinAndSelect("booking.property", "property")
      .leftJoinAndSelect("booking.tenant", "tenant")

    if (user.role === UserRole.TENANT) {
      query.where("booking.tenantId = :userId", { userId: user.id })
    } else if (user.role === UserRole.OWNER) {
      query.where("property.ownerId = :userId", { userId: user.id })
    }
    // Admins can see all bookings

    return query.getMany()
  }

  async findOne(id: string): Promise<Booking> {
    const booking = await this.bookingRepository.findOne({
      where: { id },
      relations: ["property", "tenant", "property.owner"],
    })

    if (!booking) {
      throw new NotFoundException("Booking not found")
    }

    return booking
  }

  async update(id: string, updateBookingDto: UpdateBookingDto): Promise<Booking> {
    const booking = await this.findOne(id)
    Object.assign(booking, updateBookingDto)
    return this.bookingRepository.save(booking)
  }

  async cancel(id: string, user: User): Promise<Booking> {
    const booking = await this.findOne(id)

    // Check permissions
    if (booking.tenantId !== user.id && booking.property.ownerId !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException("You can only cancel your own bookings")
    }

    // Check if booking can be cancelled (not in the past)
    if (new Date(booking.checkInDate) <= new Date()) {
      throw new BadRequestException("Cannot cancel past bookings")
    }

    booking.status = BookingStatus.CANCELLED
    const updatedBooking = await this.bookingRepository.save(booking)

    // Send notifications
    const notificationMessage =
      user.id === booking.tenantId
        ? "Votre réservation a été annulée"
        : "Une réservation a été annulée par le propriétaire"

    const recipientId = user.id === booking.tenantId ? booking.property.ownerId : booking.tenantId

    await this.notificationsService.create({
      userId: recipientId,
      title: "Réservation annulée",
      message: notificationMessage,
      type: "booking",
      relatedId: booking.id,
    })

    return updatedBooking
  }

  async confirmBooking(bookingId: string): Promise<Booking> {
    const booking = await this.findOne(bookingId)
    booking.status = BookingStatus.CONFIRMED
    return this.bookingRepository.save(booking)
  }

  async getBookingHistory(userId: string): Promise<Booking[]> {
    return this.bookingRepository.find({
      where: { tenantId: userId },
      relations: ["property"],
      order: { createdAt: "DESC" },
    })
  }
}
