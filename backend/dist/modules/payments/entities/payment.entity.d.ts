export declare class Payment {
    id: number;
    bookingId: number;
    stripePaymentIntentId: string;
    paypalOrderId: string;
    amount: number;
    currency: string;
    status: string;
    paymentMethod: string;
    metadata: any;
    createdAt: Date;
    updatedAt: Date;
}
