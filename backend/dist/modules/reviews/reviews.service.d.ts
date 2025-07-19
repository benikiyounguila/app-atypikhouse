import { Repository } from "typeorm";
import { Review } from "./entities/review.entity";
import { CreateReviewDto, UpdateReviewDto } from "./dto/review.dto";
import { User } from "../users/entities/user.entity";
import { Booking } from "../bookings/entities/booking.entity";
import { NotificationsService } from "../notifications/notifications.service";
export declare class ReviewsService {
    private reviewRepository;
    private bookingRepository;
    private notificationsService;
    constructor(reviewRepository: Repository<Review>, bookingRepository: Repository<Booking>, notificationsService: NotificationsService);
    create(createReviewDto: CreateReviewDto, author: User): Promise<Review>;
    findByProperty(propertyId: string, page: number, limit: number): Promise<{
        reviews: {
            author: {
                id: string;
                firstName: string;
                lastName: string;
            };
            id: string;
            rating: number;
            comment: string;
            isModerated: boolean;
            isApproved: boolean;
            authorId: string;
            property: import("../properties/entities/property.entity").Property;
            propertyId: string;
            booking: Booking;
            bookingId: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findByUser(userId: string, currentUser: User): Promise<Review[]>;
    findPendingReviews(page: number, limit: number): Promise<{
        reviews: Review[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    update(id: string, updateReviewDto: UpdateReviewDto, user: User): Promise<Review>;
    moderate(id: string, moderationDto: {
        isApproved: boolean;
        reason?: string;
    }, moderator: User): Promise<Review>;
    remove(id: string, user: User): Promise<void>;
}
