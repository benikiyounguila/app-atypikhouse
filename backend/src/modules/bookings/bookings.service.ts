import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from "@nestjs/common"
import { Repository, Between } from "typeorm"
import { InjectRepository } from "@nestjs/typeorm"
import { Booking, BookingStatus } from "./entities/booking.entity"
import { CreateBookingDto, UpdateBookingDto } from "./dto/booking.dto" 
import { User, UserRole } from "../users/entities/user.entity" 
import { NotificationsService } from "../notifications/notifications.service"
import { Property } from "../properties/entities/property.entity"


@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)  
    private bookingRepository: Repository<Booking>,
    @InjectRepository(Property)
    private propertyRepository: Repository<Property>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private notificationsService: NotificationsService,
  ) {
  }
  async create(createBookingDto: CreateBookingDto, user: User) {
    const existingUser = await this.userRepository.findOne({ where: { id: user.id } })
    if (!existingUser) {
      throw new NotFoundException("User not found")
    }

    const property = await this.propertyRepository.findOne({ where: { id: createBookingDto.propertyId } })
    if (!property) {
      throw new NotFoundException("Property not found")
    }
    if (!property.isAvailable) {
      throw new BadRequestException("Property is not available")
    }

    // Check for overlapping bookings
    const newCheckIn = new Date(createBookingDto.checkInDate);
    const newCheckOut = new Date(createBookingDto.checkOutDate);

    const overlappingBookings = await this.bookingRepository
      .createQueryBuilder("booking")
      .where("booking.propertyId = :propertyId", { propertyId: createBookingDto.propertyId })
      .andWhere("booking.status = :status", { status: BookingStatus.CONFIRMED })
      .andWhere(
        "("
        + "(booking.checkInDate < :newCheckOut AND booking.checkOutDate > :newCheckIn)"
        + ")",
        {
          newCheckIn,
          newCheckOut,
        },
      )
      .getMany();

    if (overlappingBookings.length > 0) {
      throw new BadRequestException("Booking dates overlap with existing reservation");
    }

    // Calculate total price
    const checkIn = new Date(createBookingDto.checkInDate)
    const checkOut = new Date(createBookingDto.checkOutDate)
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
    const totalPrice = nights * property.pricePerNight

    const booking = this.bookingRepository.create({
      ...createBookingDto,
      tenant: existingUser,
      tenantId: existingUser.id,
      totalPrice,
    });
    console.log('Booking à sauvegarder :', booking);
    const savedBooking = await this.bookingRepository.save(booking)

    // Send notification to property owner
    await this.notificationsService.create({
      userId: property.ownerId,
      title: "Nouvelle réservation",
      message: `Vous avez reçu une nouvelle réservation pour ${property.title}`,
      type: "booking",
      relatedId: savedBooking.id, // plus d’erreur ici
    });

    return savedBooking
  }

  async findAll(user: User, status?: string): Promise<Booking[]> {
    const query = this.bookingRepository
      .createQueryBuilder("booking")
      .leftJoinAndSelect("booking.property", "property")
      .leftJoinAndSelect("booking.tenant", "tenant")

    if (user.role === UserRole.TENANT) {
      // if (user.roles && user.roles.includes(UserRole.TENANT)) {
      query.where("booking.tenantId = :userId", { userId: user.id })
    } else if (user.role === UserRole.OWNER) {
    // } else if (user.roles && user.roles.includes(UserRole.OWNER)) {
      query.where("property.ownerId = :userId", { userId: user.id })
    }
    // Admins can see all bookings

    if (status) {
      query.andWhere("booking.status = :status", { status: status.toUpperCase() })
    }

    return query.getMany()
  }

  async findByProperty(propertyId: string, user: User): Promise<Booking[]> {
    const property = await this.propertyRepository.findOne({ where: { id: propertyId } })

    if (!property) {
      throw new NotFoundException("Property not found")
    }

    // Only owner or admin can view bookings for a property
    if (property.ownerId !== user.id && user.role !== UserRole.ADMIN) {
    // if (property.ownerId !== user.id && !(user.roles && user.roles.includes(UserRole.ADMIN))) {
      throw new ForbiddenException("You are not authorized to view bookings for this property")
    }

    return this.bookingRepository.find({
      where: { propertyId },
      relations: ["tenant", "property"],
      order: { createdAt: "DESC" },
    })
  }

  async findOne(id: string, user?: User): Promise<Booking> {
    const booking = await this.bookingRepository.findOne({
      where: { id },
      relations: ["property", "tenant", "property.owner"],
    })

    if (!booking) {
      throw new NotFoundException("Booking not found")
    }

    return booking
  }

  async update(id: string, updateBookingDto: UpdateBookingDto, user: User): Promise<Booking> {
    const booking = await this.findOne(id)
    Object.assign(booking, updateBookingDto)
    return this.bookingRepository.save(booking)
  }

  async cancel(id: string, user: User, reason?: string): Promise<Booking> {
    const booking = await this.findOne(id)

    // Check permissions
    if (booking.tenantId !== user.id && booking.property.ownerId !== user.id && user.role !== UserRole.ADMIN) {
    // if (booking.tenantId !== user.id && booking.property.ownerId !== user.id && !(user.roles && user.roles.includes(UserRole.ADMIN))) {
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

  async confirmBooking(bookingId: string, user: User): Promise<Booking> {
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

  async findUserBookingForProperty(userId: string, propertyId: string, bookingId?: string): Promise<Booking | undefined> {
    return this.bookingRepository.findOne({
      where: {
        tenantId: userId,
        propertyId: propertyId,
        ...(bookingId && { id: bookingId }), // Conditionally add bookingId to where clause
        status: BookingStatus.CONFIRMED, // Only consider confirmed bookings
      },
    });
  }

  async findConfirmedBookingsByProperty(propertyId: string): Promise<Booking[]> {
    return this.bookingRepository.find({
      where: {
        propertyId,
        status: BookingStatus.CONFIRMED,
      },
      select: ["checkInDate", "checkOutDate"], // Only return necessary fields
    });
  }

  async remove(id: string): Promise<void> {
    const booking = await this.findOne(id);
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    await this.bookingRepository.remove(booking);
  }
}