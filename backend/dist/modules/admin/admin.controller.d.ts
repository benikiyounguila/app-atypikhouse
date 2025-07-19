import { AdminService } from "./admin.service";
import { UserRole } from "../users/entities/user.entity";
import { CreateEquipmentTypeDto, UpdateEquipmentTypeDto, CreateDynamicFieldTypeDto, UpdateDynamicFieldTypeDto } from "./dto/admin.dto";
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getAllUsers(page?: number, limit?: number, role?: UserRole): Promise<{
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
    updateUserRole(id: string, roleDto: {
        role: UserRole;
    }, req: any): Promise<import("../users/entities/user.entity").User>;
    updateUserStatus(id: string, statusDto: {
        isActive: boolean;
    }, req: any): Promise<import("../users/entities/user.entity").User>;
    getAllProperties(page?: number, limit?: number, status?: string): Promise<{
        properties: import("../properties/entities/property.entity").Property[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    updatePropertyStatus(id: string, statusDto: {
        status: string;
        reason?: string;
    }, req: any): Promise<import("../properties/entities/property.entity").Property>;
    getAllEquipmentTypes(): Promise<import("./entities/equipment-type.entity").EquipmentType[]>;
    createEquipmentType(createEquipmentTypeDto: CreateEquipmentTypeDto, req: any): Promise<import("./entities/equipment-type.entity").EquipmentType>;
    updateEquipmentType(id: string, updateEquipmentTypeDto: UpdateEquipmentTypeDto, req: any): Promise<import("./entities/equipment-type.entity").EquipmentType>;
    deleteEquipmentType(id: string, req: any): Promise<void>;
    getAllDynamicFieldTypes(propertyType?: string): Promise<import("./entities/dynamic-field-type.entity").DynamicFieldType[]>;
    createDynamicFieldType(createDynamicFieldTypeDto: CreateDynamicFieldTypeDto, req: any): Promise<import("./entities/dynamic-field-type.entity").DynamicFieldType>;
    updateDynamicFieldType(id: string, updateDynamicFieldTypeDto: UpdateDynamicFieldTypeDto, req: any): Promise<import("./entities/dynamic-field-type.entity").DynamicFieldType>;
    deleteDynamicFieldType(id: string, req: any): Promise<void>;
    getDashboardStats(req: any): Promise<{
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
        bookings: import("../bookings/entities/booking.entity").Booking[];
        stats: any;
    }>;
    getRevenueReports(startDate: string, endDate: string): Promise<{
        revenueByMonth: any[];
        revenueByPropertyType: any[];
    }>;
}
