import { Injectable, BadRequestException } from "@nestjs/common"
import  { ConfigService } from "@nestjs/config"
import Stripe from "stripe"
import  { BookingsService } from "../bookings/bookings.service"
import { UserRole } from "../users/entities/user.entity"
import { InjectRepository } from "@nestjs/typeorm"
import { Payment } from "./entities/payment.entity"
import { Repository } from "typeorm"

@Injectable()
export class PaymentsService {
  private stripe: Stripe
  constructor(
    private configService: ConfigService,
    private bookingsService: BookingsService, 
    @InjectRepository(Payment)
    private paymentRepository: Repository<Payment>,
  ) {
    this.stripe = new Stripe(this.configService.get("STRIPE_SECRET_KEY"), {
      apiVersion: "2023-10-16",
    })
  }

  async createPaymentIntent(bookingId: string) {
    const booking = await this.bookingsService.findOne(bookingId)
    if (!booking) {
      throw new BadRequestException("Booking not found")
    }

    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: Math.round(booking.totalPrice * 100), // Convert to cents
      currency: "eur",
      metadata: {
        bookingId: booking.id,
      },
    })

    // Update booking with payment intent ID
    await this.bookingsService.update(bookingId, {
      paymentIntentId: paymentIntent.id,
    }, { id: 'system', role: UserRole.ADMIN } as any) // System user for webhook

    return {
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    }
  }

  async confirmPayment(paymentIntentId: string) {
    const paymentIntent = await this.stripe.paymentIntents.retrieve(paymentIntentId)

    if (paymentIntent.status === "succeeded") {
      const bookingId = paymentIntent.metadata.bookingId
      await this.bookingsService.confirmBooking(bookingId, { id: 'system', role: UserRole.ADMIN } as any) // System user for webhook
      return { success: true }
    }

    throw new BadRequestException("Payment not successful")
  }

  async handleWebhook(signature: string, payload: Buffer) {
    const endpointSecret = this.configService.get("STRIPE_WEBHOOK_SECRET")

    try {
      const event = this.stripe.webhooks.constructEvent(payload, signature, endpointSecret)

      switch (event.type) {
        case "payment_intent.succeeded":
          const paymentIntent = event.data.object as Stripe.PaymentIntent
          await this.confirmPayment(paymentIntent.id)
          break
        default:
          console.log(`Unhandled event type ${event.type}`)
      }
    } catch (error) {
      throw new BadRequestException("Webhook signature verification failed")
    }
  }
}
