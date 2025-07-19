export declare class CreateReviewDto {
    rating: number;
    comment: string;
    propertyId: string;
    bookingId?: string;
}
export declare class UpdateReviewDto {
    rating?: number;
    comment?: string;
}
