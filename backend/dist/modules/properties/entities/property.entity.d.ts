import { User } from "../../users/entities/user.entity";
import { Booking } from "../../bookings/entities/booking.entity";
import { Review } from "../../reviews/entities/review.entity";
import { PropertyEquipment } from "./property-equipment.entity";
import { PropertyDynamicField } from "./property-dynamic-field.entity";
export declare enum PropertyType {
    TREEHOUSE = "treehouse",
    YURT = "yurt",
    CABIN = "cabin",
    DOME = "dome",
    CONTAINER = "container",
    CAVE = "cave",
    BOAT = "boat",
    OTHER = "other"
}
export declare enum PropertyStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
    PENDING = "pending",
    REJECTED = "rejected"
}
export declare class Property {
    id: string;
    title: string;
    description: string;
    type: PropertyType;
    pricePerNight: number;
    maxGuests: number;
    bedrooms: number;
    bathrooms: number;
    images: string[];
    address: string;
    city: string;
    postalCode: string;
    country: string;
    latitude: number;
    longitude: number;
    status: PropertyStatus;
    isAvailable: boolean;
    owner: User;
    ownerId: string;
    bookings: Booking[];
    reviews: Review[];
    equipments: PropertyEquipment[];
    dynamicFields: PropertyDynamicField[];
    createdAt: Date;
    updatedAt: Date;
}
