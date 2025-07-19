import { ReviewsService } from "./reviews.service";
import type { CreateReviewDto, UpdateReviewDto } from "./dto/review.dto";
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    create(createReviewDto: CreateReviewDto, req: any): Promise<import("./entities/review.entity").Review>;
    findByProperty(propertyId: string, page?: number, limit?: number): Promise<{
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
            booking: import("../bookings/entities/booking.entity").Booking;
            bookingId: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findByUser(userId: string, req: any): Promise<import("./entities/review.entity").Review[]>;
    findPendingReviews(page?: number, limit?: number): Promise<{
        reviews: import("./entities/review.entity").Review[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    update(id: string, updateReviewDto: UpdateReviewDto, req: any): Promise<import("./entities/review.entity").Review>;
    moderate(id: string, moderationDto: {
        isApproved: boolean;
        reason?: string;
    }, req: any): Promise<import("./entities/review.entity").Review>;
    remove(id: string, req: any): Promise<void>;
}
