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
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const stripe_1 = require("stripe");
const bookings_service_1 = require("../bookings/bookings.service");
const user_entity_1 = require("../users/entities/user.entity");
const typeorm_1 = require("@nestjs/typeorm");
const payment_entity_1 = require("./entities/payment.entity");
const typeorm_2 = require("typeorm");
let PaymentsService = class PaymentsService {
    constructor(configService, bookingsService, paymentRepository) {
        this.configService = configService;
        this.bookingsService = bookingsService;
        this.paymentRepository = paymentRepository;
        this.stripe = new stripe_1.default(this.configService.get("STRIPE_SECRET_KEY"), {
            apiVersion: "2023-10-16",
        });
    }
    async createPaymentIntent(bookingId) {
        const booking = await this.bookingsService.findOne(bookingId);
        if (!booking) {
            throw new common_1.BadRequestException("Booking not found");
        }
        const paymentIntent = await this.stripe.paymentIntents.create({
            amount: Math.round(booking.totalPrice * 100),
            currency: "eur",
            metadata: {
                bookingId: booking.id,
            },
        });
        await this.bookingsService.update(bookingId, {
            paymentIntentId: paymentIntent.id,
        }, { id: 'system', role: user_entity_1.UserRole.ADMIN });
        return {
            clientSecret: paymentIntent.client_secret,
            paymentIntentId: paymentIntent.id,
        };
    }
    async confirmPayment(paymentIntentId) {
        const paymentIntent = await this.stripe.paymentIntents.retrieve(paymentIntentId);
        if (paymentIntent.status === "succeeded") {
            const bookingId = paymentIntent.metadata.bookingId;
            await this.bookingsService.confirmBooking(bookingId, { id: 'system', role: user_entity_1.UserRole.ADMIN });
            return { success: true };
        }
        throw new common_1.BadRequestException("Payment not successful");
    }
    async handleWebhook(signature, payload) {
        const endpointSecret = this.configService.get("STRIPE_WEBHOOK_SECRET");
        try {
            const event = this.stripe.webhooks.constructEvent(payload, signature, endpointSecret);
            switch (event.type) {
                case "payment_intent.succeeded":
                    const paymentIntent = event.data.object;
                    await this.confirmPayment(paymentIntent.id);
                    break;
                default:
                    console.log(`Unhandled event type ${event.type}`);
            }
        }
        catch (error) {
            throw new common_1.BadRequestException("Webhook signature verification failed");
        }
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(payment_entity_1.Payment)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        bookings_service_1.BookingsService,
        typeorm_2.Repository])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map