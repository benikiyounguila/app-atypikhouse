import { User } from "../../users/entities/user.entity";
export declare class Notification {
    id: string;
    title: string;
    message: string;
    type: "booking" | "payment" | "review" | "system" | "property" | "user";
    relatedId: string;
    isRead: boolean;
    isEmailSent: boolean;
    user: User;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
}
