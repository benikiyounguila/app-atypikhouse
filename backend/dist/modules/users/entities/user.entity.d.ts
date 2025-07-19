import { Property } from "../../properties/entities/property.entity";
import { Booking } from "../../bookings/entities/booking.entity";
import { Review } from "../../reviews/entities/review.entity";
export declare enum UserRole {
    TENANT = "tenant",
    OWNER = "owner",
    ADMIN = "admin",
    MODERATOR = "moderator"
}
export declare class User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone: string;
    role: UserRole;
    isActive: boolean;
    isEmailVerified: boolean;
    avatar: string;
    properties: Property[];
    bookings: Booking[];
    reviews: Review[];
    createdAt: Date;
    updatedAt: Date;
}
