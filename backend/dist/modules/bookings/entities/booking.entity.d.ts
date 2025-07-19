import { User } from "../../users/entities/user.entity";
import { Property } from "../../properties/entities/property.entity";
export declare enum BookingStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    CANCELLED = "cancelled",
    COMPLETED = "completed"
}
export declare class Booking {
    id: string;
    checkInDate: Date;
    checkOutDate: Date;
    numberOfGuests: number;
    totalPrice: number;
    status: BookingStatus;
    specialRequests: string;
    tenant: User;
    tenantId: string;
    property: Property;
    propertyId: string;
    paymentIntentId: string;
    createdAt: Date;
    updatedAt: Date;
}
