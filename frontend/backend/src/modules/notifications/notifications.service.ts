import { Injectable, NotFoundException } from "@nestjs/common"
import type { Repository } from "typeorm"
import type { Notification } from "./entities/notification.entity"
import type { CreateNotificationDto } from "./dto/notification.dto"

@Injectable()
export class NotificationsService {
  private notificationRepository: Repository<Notification>

  constructor(notificationRepository: Repository<Notification>) {
    this.notificationRepository = notificationRepository
  }

  async create(createNotificationDto: CreateNotificationDto): Promise<Notification> {
    const notification = this.notificationRepository.create(createNotificationDto)
    return this.notificationRepository.save(notification)
  }

  async findUserNotifications(userId: string, page: number, limit: number) {
    const [notifications, total] = await this.notificationRepository.findAndCount({
      where: { userId },
      order: { createdAt: "DESC" },
      skip: (page - 1) * limit,
      take: limit,
    })

    return {
      notifications,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    }
  }

  async getUnreadCount(userId: string): Promise<{ count: number }> {
    const count = await this.notificationRepository.count({
      where: { userId, isRead: false },
    })

    return { count }
  }

  async markAsRead(id: string, userId: string): Promise<Notification> {
    const notification = await this.notificationRepository.findOne({
      where: { id, userId },
    })

    if (!notification) {
      throw new NotFoundException("Notification non trouvée")
    }

    notification.isRead = true
    return this.notificationRepository.save(notification)
  }

  async markAllAsRead(userId: string): Promise<void> {
    await this.notificationRepository.update({ userId, isRead: false }, { isRead: true })
  }

  async remove(id: string, userId: string): Promise<void> {
    const notification = await this.notificationRepository.findOne({
      where: { id, userId },
    })

    if (!notification) {
      throw new NotFoundException("Notification non trouvée")
    }

    await this.notificationRepository.remove(notification)
  }
}
