import { Repository } from "typeorm";
import { Notification } from "./entities/notification.entity";
import { CreateNotificationDto } from "./dto/notification.dto";
import { User } from "../users/entities/user.entity";
export declare class NotificationsService {
    private notificationRepository;
    private userRepository;
    constructor(notificationRepository: Repository<Notification>, userRepository: Repository<User>);
    create(createNotificationDto: CreateNotificationDto): Promise<Notification>;
    findUserNotifications(userId: string, page: number, limit: number): Promise<{
        notifications: Notification[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    getUnreadCount(userId: string): Promise<{
        count: number;
    }>;
    markAsRead(id: string, userId: string): Promise<Notification>;
    markAllAsRead(userId: string): Promise<void>;
    remove(id: string, userId: string): Promise<void>;
}
