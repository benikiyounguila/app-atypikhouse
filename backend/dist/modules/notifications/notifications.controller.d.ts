import { NotificationsService } from "./notifications.service";
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    findUserNotifications(req: any, page?: number, limit?: number): Promise<{
        notifications: import("./entities/notification.entity").Notification[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    getUnreadCount(req: any): Promise<{
        count: number;
    }>;
    markAsRead(id: string, req: any): Promise<import("./entities/notification.entity").Notification>;
    markAllAsRead(req: any): Promise<void>;
    remove(id: string, req: any): Promise<void>;
}
