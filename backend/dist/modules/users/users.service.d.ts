import type { Repository } from "typeorm";
import { User, UserRole } from "./entities/user.entity";
import { CreateUserDto, UpdateUserDto, UpdateProfileDto } from "./dto/user.dto";
import { Property } from "../properties/entities/property.entity";
import { Booking } from "../bookings/entities/booking.entity";
import { Review } from "../reviews/entities/review.entity";
import { NotificationsService } from "../notifications/notifications.service";
export declare class UsersService {
    private userRepository;
    private propertyRepository;
    private bookingRepository;
    private reviewRepository;
    private notificationsService;
    constructor(userRepository: Repository<User>, propertyRepository: Repository<Property>, bookingRepository: Repository<Booking>, reviewRepository: Repository<Review>, notificationsService: NotificationsService);
    create(createUserDto: CreateUserDto): Promise<User>;
    findAll(page: number, limit: number, role?: UserRole): Promise<{
        users: User[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findById(id: string, currentUser?: User): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    updateProfile(userId: string, updateProfileDto: UpdateProfileDto): Promise<User>;
    update(id: string, updateUserDto: UpdateUserDto, admin: User): Promise<User>;
    updateRole(userId: string, newRole: UserRole, admin: User): Promise<User>;
    updateStatus(userId: string, isActive: boolean, admin: User): Promise<User>;
    search(query: string, role?: UserRole): Promise<User[]>;
    remove(id: string, admin: User): Promise<void>;
    getUserProperties(userId: string, currentUser: User): Promise<Property[]>;
    getUserBookings(userId: string, currentUser: User): Promise<Booking[]>;
    getUserReviews(userId: string): Promise<Review[]>;
    getUserStats(userId: string): Promise<any>;
}
