"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const review_entity_1 = require("./entities/review.entity");
const user_entity_1 = require("../users/entities/user.entity");
const typeorm_2 = require("@nestjs/typeorm");
const booking_entity_1 = require("../bookings/entities/booking.entity");
const notifications_service_1 = require("../notifications/notifications.service");
let ReviewsService = class ReviewsService {
    constructor(reviewRepository, bookingRepository, notificationsService) {
        this.reviewRepository = reviewRepository;
        this.bookingRepository = bookingRepository;
        this.notificationsService = notificationsService;
    }
    async create(createReviewDto, author) {
        const booking = await this.bookingRepository.findOne({
            where: {
                id: createReviewDto.bookingId,
            },
        });
        if (!booking) {
            throw new common_1.BadRequestException("Vous ne pouvez commenter que les propriétés où vous avez séjourné");
        }
        const existingReview = await this.reviewRepository.findOne({
            where: { bookingId: createReviewDto.bookingId },
        });
        if (existingReview) {
            throw new common_1.BadRequestException("Vous avez déjà commenté cette réservation");
        }
        const review = this.reviewRepository.create({
            ...createReviewDto,
            author,
            authorId: author.id,
        });
        const savedReview = await this.reviewRepository.save(review);
        await this.notificationsService.create({
            userId: booking.property.ownerId,
            title: "Nouveau commentaire",
            message: `Vous avez reçu un nouveau commentaire ${savedReview.rating} étoiles pour ${booking.property.title}`,
            type: "review",
            relatedId: savedReview.id,
        });
        return savedReview;
    }
    async findByProperty(propertyId, page, limit) {
        const [reviews, total] = await this.reviewRepository.findAndCount({
            where: { propertyId, isApproved: true },
            relations: ["author"],
            order: { createdAt: "DESC" },
            skip: (page - 1) * limit,
            take: limit,
        });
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
        };
    }
    async findByUser(userId, currentUser) {
        if (userId !== currentUser.id && currentUser.role !== user_entity_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException("Vous ne pouvez voir que vos propres commentaires");
        }
        return this.reviewRepository.find({
            where: { authorId: userId },
            relations: ["property"],
            order: { createdAt: "DESC" },
        });
    }
    async findPendingReviews(page, limit) {
        const [reviews, total] = await this.reviewRepository.findAndCount({
            where: { isModerated: false },
            relations: ["author", "property"],
            order: { createdAt: "ASC" },
            skip: (page - 1) * limit,
            take: limit,
        });
        return {
            reviews,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    }
    async update(id, updateReviewDto, user) {
        const review = await this.reviewRepository.findOne({
            where: { id },
            relations: ["author"],
        });
        if (!review) {
            throw new common_1.NotFoundException("Commentaire non trouvé");
        }
        if (review.authorId !== user.id && user.role !== user_entity_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException("Vous ne pouvez modifier que vos propres commentaires");
        }
        if (updateReviewDto.comment && updateReviewDto.comment !== review.comment) {
            review.isModerated = false;
            review.isApproved = false;
        }
        Object.assign(review, updateReviewDto);
        return this.reviewRepository.save(review);
    }
    async moderate(id, moderationDto, moderator) {
        const review = await this.reviewRepository.findOne({
            where: { id },
            relations: ["author", "property"],
        });
        if (!review) {
            throw new common_1.NotFoundException("Commentaire non trouvé");
        }
        review.isModerated = true;
        review.isApproved = moderationDto.isApproved;
        const savedReview = await this.reviewRepository.save(review);
        const message = moderationDto.isApproved
            ? "Votre commentaire a été approuvé"
            : `Votre commentaire a été rejeté${moderationDto.reason ? `: ${moderationDto.reason}` : ""}`;
        await this.notificationsService.create({
            userId: review.authorId,
            title: "Modération de commentaire",
            message,
            type: "review",
            relatedId: review.id,
        });
        return savedReview;
    }
    async remove(id, user) {
        const review = await this.reviewRepository.findOne({
            where: { id },
            relations: ["author"],
        });
        if (!review) {
            throw new common_1.NotFoundException("Commentaire non trouvé");
        }
        if (review.authorId !== user.id && user.role !== user_entity_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException("Vous ne pouvez supprimer que vos propres commentaires");
        }
        await this.reviewRepository.remove(review);
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(review_entity_1.Review)),
    __param(1, (0, typeorm_2.InjectRepository)(booking_entity_1.Booking)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository,
        notifications_service_1.NotificationsService])
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map