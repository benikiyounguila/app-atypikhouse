import { ConfigService } from "@nestjs/config";
import { BookingsService } from "../bookings/bookings.service";
import { Payment } from "./entities/payment.entity";
import { Repository } from "typeorm";
export declare class PaymentsService {
    private configService;
    private bookingsService;
    private paymentRepository;
    private stripe;
    constructor(configService: ConfigService, bookingsService: BookingsService, paymentRepository: Repository<Payment>);
    createPaymentIntent(bookingId: string): Promise<{
        clientSecret: string;
        paymentIntentId: string;
    }>;
    confirmPayment(paymentIntentId: string): Promise<{
        success: boolean;
    }>;
    handleWebhook(signature: string, payload: Buffer): Promise<void>;
}
