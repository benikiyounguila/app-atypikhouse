import { Controller, Get, Post, Patch, Param, Delete, UseGuards, Request, Query, Body } from "@nestjs/common"
import { ReviewsService } from "./reviews.service"
import type { CreateReviewDto, UpdateReviewDto } from "./dto/review.dto"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"
import { RolesGuard } from "../auth/guards/roles.guard"
import { Roles } from "../../common/decorators/roles.decorator"
import { UserRole } from "../users/entities/user.entity"
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger"

@ApiTags("reviews")
@Controller("reviews")
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  create(@Body() createReviewDto: CreateReviewDto, @Request() req) {
    return this.reviewsService.create(createReviewDto, req.user)
  }

  @Get("property/:propertyId")
  findByProperty(@Param("propertyId") propertyId: string, @Query("page") page = 1, @Query("limit") limit = 10) {
    return this.reviewsService.findByProperty(propertyId, page, limit)
  }

  @Get("user/:userId")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  findByUser(@Param("userId") userId: string, @Request() req) {
    return this.reviewsService.findByUser(userId, req.user)
  }

  @Get("pending")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MODERATOR)
  @ApiBearerAuth()
  findPendingReviews(@Query("page") page = 1, @Query("limit") limit = 20) {
    return this.reviewsService.findPendingReviews(page, limit)
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  update(@Param("id") id: string, updateReviewDto: UpdateReviewDto, @Request() req) {
    return this.reviewsService.update(id, updateReviewDto, req.user)
  }

  @Patch(":id/moderate")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MODERATOR)
  @ApiBearerAuth()
  moderate(@Param("id") id: string, moderationDto: { isApproved: boolean; reason?: string }, @Request() req) {
    return this.reviewsService.moderate(id, moderationDto, req.user)
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  remove(@Param("id") id: string, @Request() req) {
    return this.reviewsService.remove(id, req.user)
  }
}
