import { PropertyType, PropertyStatus } from "../entities/property.entity";
export declare class CreatePropertyDto {
    title: string;
    description: string;
    type: PropertyType;
    pricePerNight: number;
    maxGuests: number;
    bedrooms: number;
    bathrooms: number;
    address: string;
    city: string;
    postalCode: string;
    country: string;
    latitude: number;
    longitude: number;
    equipmentIds?: string[];
    dynamicFields?: Array<{
        fieldTypeId: string;
        value: string | number | boolean;
    }>;
}
export declare class UpdatePropertyDto {
    title?: string;
    description?: string;
    type?: PropertyType;
    pricePerNight?: number;
    maxGuests?: number;
    bedrooms?: number;
    bathrooms?: number;
    address?: string;
    city?: string;
    postalCode?: string;
    country?: string;
    latitude?: number;
    longitude?: number;
    status?: PropertyStatus;
    isAvailable?: boolean;
    equipmentIds?: string[];
    dynamicFields?: Array<{
        fieldTypeId: string;
        value: string | number | boolean;
    }>;
}
export declare class PropertySearchDto {
    city?: string;
    type?: PropertyType;
    minPrice?: number;
    maxPrice?: number;
    minGuests?: number;
    checkIn?: string;
    checkOut?: string;
    equipmentIds?: string[];
}
export declare class PropertyAvailabilityDto {
    date: string;
    isAvailable: boolean;
    priceOverride?: number;
    reason?: string;
}
