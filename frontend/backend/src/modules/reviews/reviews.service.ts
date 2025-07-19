import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from "@nestjs/common"
import type { Repository } from "typeorm"
import type { Review } from "./entities/review.entity"
import type { CreateReviewDto, UpdateReviewDto } from "./dto/review.dto"
import { type User, UserRole } from "../users/entities/user.entity"
import type { BookingsService } from "../bookings/bookings.service"
import type { NotificationsService } from "../notifications/notifications.service"

@Injectable()
export class ReviewsService {
  constructor(
    private reviewRepository: Repository<Review>,
    private bookingsService: BookingsService,
    private notificationsService: NotificationsService,
  ) {}

  async create(createReviewDto: CreateReviewDto, author: User): Promise<Review> {
    // Vérifier que l'utilisateur a bien séjourné dans cette propriété
    const booking = await this.bookingsService.findUserBookingForProperty(
      author.id,
      createReviewDto.propertyId,
      createReviewDto.bookingId,
    )

    if (!booking) {
      throw new BadRequestException("Vous ne pouvez commenter que les propriétés où vous avez séjourné")
    }

    // Vérifier qu'il n'y a pas déjà un commentaire pour cette réservation
    const existingReview = await this.reviewRepository.findOne({
      where: { bookingId: createReviewDto.bookingId },
    })

    if (existingReview) {
      throw new BadRequestException("Vous avez déjà commenté cette réservation")
    }

    const review = this.reviewRepository.create({
      ...createReviewDto,
      author,
      authorId: author.id,
    })

    const savedReview = await this.reviewRepository.save(review)

    // Notifier le propriétaire
    await this.notificationsService.create({
      userId: booking.property.ownerId,
      title: "Nouveau commentaire",
      message: `Vous avez reçu un nouveau commentaire ${savedReview.rating} étoiles pour ${booking.property.title}`,
      type: "review",
      relatedId: savedReview.id,
    })

    return savedReview
  }

  async findByProperty(propertyId: string, page: number, limit: number) {
    const [reviews, total] = await this.reviewRepository.findAndCount({
      where: { propertyId, isApproved: true },
      relations: ["author"],
      order: { createdAt: "DESC" },
      skip: (page - 1) * limit,
      take: limit,
    })

    return {
      reviews: reviews.map((review) => ({
        ...review,
        author: {
          id: review.author.id,
          firstName: review.author.firstName,
          lastName: review.author.lastName,
        },
      })),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    }
  }

  async findByUser(userId: string, currentUser: User) {
    if (userId !== currentUser.id && currentUser.role !== UserRole.ADMIN) {
      throw new ForbiddenException("Vous ne pouvez voir que vos propres commentaires")
    }

    return this.reviewRepository.find({
      where: { authorId: userId },
      relations: ["property"],
      order: { createdAt: "DESC" },
    })
  }

  async findPendingReviews(page: number, limit: number) {
    const [reviews, total] = await this.reviewRepository.findAndCount({
      where: { isModerated: false },
      relations: ["author", "property"],
      order: { createdAt: "ASC" },
      skip: (page - 1) * limit,
      take: limit,
    })

    return {
      reviews,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    }
  }

  async update(id: string, updateReviewDto: UpdateReviewDto, user: User): Promise<Review> {
    const review = await this.reviewRepository.findOne({
      where: { id },
      relations: ["author"],
    })

    if (!review) {
      throw new NotFoundException("Commentaire non trouvé")
    }

    if (review.authorId !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException("Vous ne pouvez modifier que vos propres commentaires")
    }

    // Remettre en modération si le contenu change
    if (updateReviewDto.comment && updateReviewDto.comment !== review.comment) {
      review.isModerated = false
      review.isApproved = false
    }

    Object.assign(review, updateReviewDto)
    return this.reviewRepository.save(review)
  }

  async moderate(id: string, moderationDto: { isApproved: boolean; reason?: string }, moderator: User) {
    const review = await this.reviewRepository.findOne({
      where: { id },
      relations: ["author", "property"],
    })

    if (!review) {
      throw new NotFoundException("Commentaire non trouvé")
    }

    review.isModerated = true
    review.isApproved = moderationDto.isApproved

    const savedReview = await this.reviewRepository.save(review)

    // Notifier l'auteur du commentaire
    const message = moderationDto.isApproved
      ? "Votre commentaire a été approuvé"
      : `Votre commentaire a été rejeté${moderationDto.reason ? `: ${moderationDto.reason}` : ""}`

    await this.notificationsService.create({
      userId: review.authorId,
      title: "Modération de commentaire",
      message,
      type: "review",
      relatedId: review.id,
    })

    return savedReview
  }

  async remove(id: string, user: User): Promise<void> {
    const review = await this.reviewRepository.findOne({
      where: { id },
      relations: ["author"],
    })

    if (!review) {
      throw new NotFoundException("Commentaire non trouvé")
    }

    if (review.authorId !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException("Vous ne pouvez supprimer que vos propres commentaires")
    }

    await this.reviewRepository.remove(review)
  }
}
