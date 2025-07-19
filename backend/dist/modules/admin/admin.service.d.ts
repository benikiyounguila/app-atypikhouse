import type { Repository } from "typeorm";
import { User, UserRole } from "../users/entities/user.entity";
import { Property } from "../properties/entities/property.entity";
import { Booking } from "../bookings/entities/booking.entity";
import { EquipmentType } from "./entities/equipment-type.entity";
import { DynamicFieldType } from "./entities/dynamic-field-type.entity";
import { NotificationsService } from "../notifications/notifications.service";
import { CreateEquipmentTypeDto, UpdateEquipmentTypeDto, CreateDynamicFieldTypeDto, UpdateDynamicFieldTypeDto } from "./dto/admin.dto";
export declare class AdminService {
    private userRepository;
    private propertyRepository;
    private bookingRepository;
    private equipmentTypeRepository;
    private dynamicFieldTypeRepository;
    private notificationsService;
    constructor(userRepository: Repository<User>, propertyRepository: Repository<Property>, bookingRepository: Repository<Booking>, equipmentTypeRepository: Repository<EquipmentType>, dynamicFieldTypeRepository: Repository<DynamicFieldType>, notificationsService: NotificationsService);
    getAllUsers(page: number, limit: number, role?: UserRole): Promise<{
        users: {
            id: string;
            firstName: string;
            lastName: string;
            email: string;
            role: UserRole;
            isActive: boolean;
            isEmailVerified: boolean;
            createdAt: Date;
        }[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    updateUserRole(userId: string, newRole: UserRole, admin: User): Promise<User>;
    updateUserStatus(userId: string, isActive: boolean, admin: User): Promise<User>;
    getAllProperties(page: number, limit: number, status?: string): Promise<{
        properties: Property[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    updatePropertyStatus(propertyId: string, status: string, reason: string, admin: User): Promise<Property>;
    getAllEquipmentTypes(): Promise<EquipmentType[]>;
    createEquipmentType(createEquipmentTypeDto: CreateEquipmentTypeDto, admin: User): Promise<EquipmentType>;
    updateEquipmentType(id: string, updateEquipmentTypeDto: UpdateEquipmentTypeDto, admin: User): Promise<EquipmentType>;
    deleteEquipmentType(id: string, admin: User): Promise<void>;
    getAllDynamicFieldTypes(propertyType?: string): Promise<DynamicFieldType[]>;
    createDynamicFieldType(createDynamicFieldTypeDto: CreateDynamicFieldTypeDto, admin: User): Promise<DynamicFieldType>;
    updateDynamicFieldType(id: string, updateDynamicFieldTypeDto: UpdateDynamicFieldTypeDto, admin: User): Promise<DynamicFieldType>;
    deleteDynamicFieldType(id: string, admin: User): Promise<void>;
    getDashboardStats(user: User): Promise<{
        totalUsers: number;
        totalProperties: number;
        totalBookings: number;
        pendingProperties: number;
        pendingReviews: number;
        totalRevenue: number;
        ownerProperties?: undefined;
        ownerBookings?: undefined;
        pendingOwnerBookings?: undefined;
        ownerRevenue?: undefined;
        tenantBookings?: undefined;
        pendingTenantBookings?: undefined;
        confirmedTenantBookings?: undefined;
    } | {
        ownerProperties: number;
        ownerBookings: number;
        pendingOwnerBookings: number;
        ownerRevenue: number;
        totalUsers?: undefined;
        totalProperties?: undefined;
        totalBookings?: undefined;
        pendingProperties?: undefined;
        pendingReviews?: undefined;
        totalRevenue?: undefined;
        tenantBookings?: undefined;
        pendingTenantBookings?: undefined;
        confirmedTenantBookings?: undefined;
    } | {
        tenantBookings: number;
        pendingTenantBookings: number;
        confirmedTenantBookings: number;
        totalUsers?: undefined;
        totalProperties?: undefined;
        totalBookings?: undefined;
        pendingProperties?: undefined;
        pendingReviews?: undefined;
        totalRevenue?: undefined;
        ownerProperties?: undefined;
        ownerBookings?: undefined;
        pendingOwnerBookings?: undefined;
        ownerRevenue?: undefined;
    } | {
        totalUsers?: undefined;
        totalProperties?: undefined;
        totalBookings?: undefined;
        pendingProperties?: undefined;
        pendingReviews?: undefined;
        totalRevenue?: undefined;
        ownerProperties?: undefined;
        ownerBookings?: undefined;
        pendingOwnerBookings?: undefined;
        ownerRevenue?: undefined;
        tenantBookings?: undefined;
        pendingTenantBookings?: undefined;
        confirmedTenantBookings?: undefined;
    }>;
    getBookingReports(startDate: string, endDate: string): Promise<{
        bookings: Booking[];
        stats: any;
    }>;
    getRevenueReports(startDate: string, endDate: string): Promise<{
        revenueByMonth: any[];
        revenueByPropertyType: any[];
    }>;
    private notifyOwnersAboutEquipmentChange;
    private notifyOwnersAboutDynamicFieldChange;
}
