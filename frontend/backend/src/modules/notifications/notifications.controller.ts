import { Controller, Get, Patch, Param, Delete, UseGuards, Request, Query } from "@nestjs/common"
import type { NotificationsService } from "./notifications.service"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger"

@ApiTags("notifications")
@Controller("notifications")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  findUserNotifications(@Request() req, @Query("page") page = 1, @Query("limit") limit = 20) {
    return this.notificationsService.findUserNotifications(req.user.id, page, limit)
  }

  @Get("unread-count")
  getUnreadCount(@Request() req) {
    return this.notificationsService.getUnreadCount(req.user.id)
  }

  @Patch(":id/read")
  markAsRead(@Param("id") id: string, @Request() req) {
    return this.notificationsService.markAsRead(id, req.user.id)
  }

  @Patch("mark-all-read")
  markAllAsRead(@Request() req) {
    return this.notificationsService.markAllAsRead(req.user.id)
  }

  @Delete(":id")
  remove(@Param("id") id: string, @Request() req) {
    return this.notificationsService.remove(id, req.user.id)
  }
}
