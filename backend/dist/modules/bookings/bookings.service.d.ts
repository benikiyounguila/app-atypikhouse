import { Repository } from "typeorm";
import { Booking } from "./entities/booking.entity";
import { CreateBookingDto, UpdateBookingDto } from "./dto/booking.dto";
import { User } from "../users/entities/user.entity";
import { NotificationsService } from "../notifications/notifications.service";
import { Property } from "../properties/entities/property.entity";
export declare class BookingsService {
    private bookingRepository;
    private propertyRepository;
    private userRepository;
    private notificationsService;
    constructor(bookingRepository: Repository<Booking>, propertyRepository: Repository<Property>, userRepository: Repository<User>, notificationsService: NotificationsService);
    create(createBookingDto: CreateBookingDto, user: User): Promise<Booking>;
    findAll(user: User, status?: string): Promise<Booking[]>;
    findByProperty(propertyId: string, user: User): Promise<Booking[]>;
    findOne(id: string, user?: User): Promise<Booking>;
    update(id: string, updateBookingDto: UpdateBookingDto, user: User): Promise<Booking>;
    cancel(id: string, user: User, reason?: string): Promise<Booking>;
    confirmBooking(bookingId: string, user: User): Promise<Booking>;
    getBookingHistory(userId: string): Promise<Booking[]>;
    findUserBookingForProperty(userId: string, propertyId: string, bookingId?: string): Promise<Booking | undefined>;
    findConfirmedBookingsByProperty(propertyId: string): Promise<Booking[]>;
    remove(id: string): Promise<void>;
}
