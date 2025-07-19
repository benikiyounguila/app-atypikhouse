import { UsersService } from "../users/users.service";
import { RegisterDto } from "./dto/auth.dto";
import { User } from "../users/entities/user.entity";
import { Repository } from "typeorm";
import { JwtService } from "@nestjs/jwt";
import { NotificationsService } from "../notifications/notifications.service";
import { ConfigService } from "@nestjs/config";
export declare class AuthService {
    private userRepository;
    private usersService;
    private configService;
    private jwtService;
    private notificationsService;
    constructor(userRepository: Repository<User>, usersService: UsersService, configService: ConfigService, jwtService: JwtService, notificationsService: NotificationsService);
    validateUser(email: string, password: string): Promise<any>;
    login(user: any): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            firstName: any;
            lastName: any;
            role: any;
        };
    }>;
    register(registerDto: RegisterDto): Promise<{
        id: string;
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        role: import("../users/entities/user.entity").UserRole;
        isActive: boolean;
        isEmailVerified: boolean;
        avatar: string;
        properties: import("../properties/entities/property.entity").Property[];
        bookings: import("../bookings/entities/booking.entity").Booking[];
        reviews: import("../reviews/entities/review.entity").Review[];
        createdAt: Date;
        updatedAt: Date;
    }>;
}
