import { User } from "../../users/entities/user.entity";
import { Property } from "../../properties/entities/property.entity";
import { Booking } from "../../bookings/entities/booking.entity";
export declare class Review {
    id: string;
    rating: number;
    comment: string;
    isModerated: boolean;
    isApproved: boolean;
    author: User;
    authorId: string;
    property: Property;
    propertyId: string;
    booking: Booking;
    bookingId: string;
    createdAt: Date;
    updatedAt: Date;
}
