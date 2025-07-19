"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const booking_entity_1 = require("./entities/booking.entity");
const user_entity_1 = require("../users/entities/user.entity");
const notifications_service_1 = require("../notifications/notifications.service");
const property_entity_1 = require("../properties/entities/property.entity");
let BookingsService = class BookingsService {
    constructor(bookingRepository, propertyRepository, userRepository, notificationsService) {
        this.bookingRepository = bookingRepository;
        this.propertyRepository = propertyRepository;
        this.userRepository = userRepository;
        this.notificationsService = notificationsService;
    }
    async create(createBookingDto, user) {
        const existingUser = await this.userRepository.findOne({ where: { id: user.id } });
        if (!existingUser) {
            throw new common_1.NotFoundException("User not found");
        }
        const property = await this.propertyRepository.findOne({ where: { id: createBookingDto.propertyId } });
        if (!property) {
            throw new common_1.NotFoundException("Property not found");
        }
        if (!property.isAvailable) {
            throw new common_1.BadRequestException("Property is not available");
        }
        const newCheckIn = new Date(createBookingDto.checkInDate);
        const newCheckOut = new Date(createBookingDto.checkOutDate);
        const overlappingBookings = await this.bookingRepository
            .createQueryBuilder("booking")
            .where("booking.propertyId = :propertyId", { propertyId: createBookingDto.propertyId })
            .andWhere("booking.status = :status", { status: booking_entity_1.BookingStatus.CONFIRMED })
            .andWhere("("
            + "(booking.checkInDate < :newCheckOut AND booking.checkOutDate > :newCheckIn)"
            + ")", {
            newCheckIn,
            newCheckOut,
        })
            .getMany();
        if (overlappingBookings.length > 0) {
            throw new common_1.BadRequestException("Booking dates overlap with existing reservation");
        }
        const checkIn = new Date(createBookingDto.checkInDate);
        const checkOut = new Date(createBookingDto.checkOutDate);
        const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
        const totalPrice = nights * property.pricePerNight;
        const booking = this.bookingRepository.create({
            ...createBookingDto,
            tenant: existingUser,
            tenantId: existingUser.id,
            totalPrice,
        });
        console.log('Booking à sauvegarder :', booking);
        const savedBooking = await this.bookingRepository.save(booking);
        await this.notificationsService.create({
            userId: property.ownerId,
            title: "Nouvelle réservation",
            message: `Vous avez reçu une nouvelle réservation pour ${property.title}`,
            type: "booking",
            relatedId: savedBooking.id,
        });
        return savedBooking;
    }
    async findAll(user, status) {
        const query = this.bookingRepository
            .createQueryBuilder("booking")
            .leftJoinAndSelect("booking.property", "property")
            .leftJoinAndSelect("booking.tenant", "tenant");
        if (user.role === user_entity_1.UserRole.TENANT) {
            query.where("booking.tenantId = :userId", { userId: user.id });
        }
        else if (user.role === user_entity_1.UserRole.OWNER) {
            query.where("property.ownerId = :userId", { userId: user.id });
        }
        if (status) {
            query.andWhere("booking.status = :status", { status: status.toUpperCase() });
        }
        return query.getMany();
    }
    async findByProperty(propertyId, user) {
        const property = await this.propertyRepository.findOne({ where: { id: propertyId } });
        if (!property) {
            throw new common_1.NotFoundException("Property not found");
        }
        if (property.ownerId !== user.id && user.role !== user_entity_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException("You are not authorized to view bookings for this property");
        }
        return this.bookingRepository.find({
            where: { propertyId },
            relations: ["tenant", "property"],
            order: { createdAt: "DESC" },
        });
    }
    async findOne(id, user) {
        const booking = await this.bookingRepository.findOne({
            where: { id },
            relations: ["property", "tenant", "property.owner"],
        });
        if (!booking) {
            throw new common_1.NotFoundException("Booking not found");
        }
        return booking;
    }
    async update(id, updateBookingDto, user) {
        const booking = await this.findOne(id);
        Object.assign(booking, updateBookingDto);
        return this.bookingRepository.save(booking);
    }
    async cancel(id, user, reason) {
        const booking = await this.findOne(id);
        if (booking.tenantId !== user.id && booking.property.ownerId !== user.id && user.role !== user_entity_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException("You can only cancel your own bookings");
        }
        if (new Date(booking.checkInDate) <= new Date()) {
            throw new common_1.BadRequestException("Cannot cancel past bookings");
        }
        booking.status = booking_entity_1.BookingStatus.CANCELLED;
        const updatedBooking = await this.bookingRepository.save(booking);
        const notificationMessage = user.id === booking.tenantId
            ? "Votre réservation a été annulée"
            : "Une réservation a été annulée par le propriétaire";
        const recipientId = user.id === booking.tenantId ? booking.property.ownerId : booking.tenantId;
        await this.notificationsService.create({
            userId: recipientId,
            title: "Réservation annulée",
            message: notificationMessage,
            type: "booking",
            relatedId: booking.id,
        });
        return updatedBooking;
    }
    async confirmBooking(bookingId, user) {
        const booking = await this.findOne(bookingId);
        booking.status = booking_entity_1.BookingStatus.CONFIRMED;
        return this.bookingRepository.save(booking);
    }
    async getBookingHistory(userId) {
        return this.bookingRepository.find({
            where: { tenantId: userId },
            relations: ["property"],
            order: { createdAt: "DESC" },
        });
    }
    async findUserBookingForProperty(userId, propertyId, bookingId) {
        return this.bookingRepository.findOne({
            where: {
                tenantId: userId,
                propertyId: propertyId,
                ...(bookingId && { id: bookingId }),
                status: booking_entity_1.BookingStatus.CONFIRMED,
            },
        });
    }
    async findConfirmedBookingsByProperty(propertyId) {
        return this.bookingRepository.find({
            where: {
                propertyId,
                status: booking_entity_1.BookingStatus.CONFIRMED,
            },
            select: ["checkInDate", "checkOutDate"],
        });
    }
    async remove(id) {
        const booking = await this.findOne(id);
        if (!booking) {
            throw new common_1.NotFoundException('Booking not found');
        }
        await this.bookingRepository.remove(booking);
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(booking_entity_1.Booking)),
    __param(1, (0, typeorm_2.InjectRepository)(property_entity_1.Property)),
    __param(2, (0, typeorm_2.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository,
        typeorm_1.Repository,
        notifications_service_1.NotificationsService])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map