export declare class CreateNotificationDto {
    userId: string;
    title: string;
    message: string;
    type: "booking" | "payment" | "review" | "system" | "property" | "user";
    relatedId?: string;
}
