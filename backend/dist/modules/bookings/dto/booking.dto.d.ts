import { BookingStatus } from "../entities/booking.entity";
export declare class CreateBookingDto {
    propertyId: string;
    checkInDate: string;
    checkOutDate: string;
    numberOfGuests: number;
    specialRequests?: string;
}
export declare class UpdateBookingDto {
    checkInDate?: string;
    checkOutDate?: string;
    numberOfGuests?: number;
    status?: BookingStatus;
    specialRequests?: string;
    paymentIntentId?: string;
}
export declare class BookingSearchDto {
    status?: BookingStatus;
    propertyId?: string;
    tenantId?: string;
    startDate?: string;
    endDate?: string;
}
