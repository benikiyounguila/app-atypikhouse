import { CreateBookingDto, UpdateBookingDto } from "./dto/booking.dto";
import { BookingsService } from "./bookings.service";
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    create(createBookingDto: CreateBookingDto, req: any): Promise<import("./entities/booking.entity").Booking>;
    findAll(req: any, status?: string): Promise<import("./entities/booking.entity").Booking[]>;
    getBookingHistory(req: any): Promise<import("./entities/booking.entity").Booking[]>;
    findByProperty(propertyId: string, req: any): Promise<import("./entities/booking.entity").Booking[]>;
    getConfirmedBookingsByProperty(propertyId: string): Promise<import("./entities/booking.entity").Booking[]>;
    findOne(id: string, req: any): Promise<import("./entities/booking.entity").Booking>;
    update(id: string, updateBookingDto: UpdateBookingDto, req: any): Promise<import("./entities/booking.entity").Booking>;
    cancel(id: string, cancelDto: {
        reason?: string;
    }, req: any): Promise<import("./entities/booking.entity").Booking>;
    confirm(id: string, req: any): Promise<import("./entities/booking.entity").Booking>;
    remove(id: string): Promise<void>;
}
