import { AuthService } from './auth.service';
import { RegisterDto } from './dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
    login(req: {
        user: any;
    }): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            firstName: any;
            lastName: any;
            role: any;
        };
    }>;
}
