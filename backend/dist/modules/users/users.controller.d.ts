import { UsersService } from "./users.service";
import type { CreateUserDto, UpdateUserDto, UpdateProfileDto } from "./dto/user.dto";
import { UserRole } from "./entities/user.entity";
import { Request as ExpressRequest } from 'express';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<import("./entities/user.entity").User>;
    findAll(page?: number, limit?: number, role?: UserRole): Promise<{
        users: import("./entities/user.entity").User[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    getProfile(req: ExpressRequest): Promise<import("./entities/user.entity").User>;
    updateProfile(req: ExpressRequest, updateProfileDto: UpdateProfileDto): Promise<import("./entities/user.entity").User>;
    search(query: string, role?: UserRole): Promise<import("./entities/user.entity").User[]>;
    findOne(id: string, req: ExpressRequest): Promise<import("./entities/user.entity").User>;
    update(id: string, updateUserDto: UpdateUserDto, req: ExpressRequest): Promise<import("./entities/user.entity").User>;
    updateRole(id: string, roleDto: {
        role: UserRole;
    }, req: ExpressRequest): Promise<import("./entities/user.entity").User>;
    updateStatus(id: string, statusDto: {
        isActive: boolean;
    }, req: ExpressRequest): Promise<import("./entities/user.entity").User>;
    remove(id: string, req: ExpressRequest): Promise<void>;
    getUserProperties(id: string, req: ExpressRequest): Promise<import("../properties/entities/property.entity").Property[]>;
    getUserBookings(id: string, req: ExpressRequest): Promise<import("../bookings/entities/booking.entity").Booking[]>;
    getUserReviews(id: string): Promise<import("../reviews/entities/review.entity").Review[]>;
}
