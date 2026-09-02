export type PaymentStatus =
  | "pending"
  | "authorized"
  | "captured"
  | "failed"
  | "partially_refunded"
  | "refunded"
  | "voided";

export class Payment {
  id?: string;
  saleId: string;
  businessId: string;
  amount: number;
  currency: string;
  method: string;
  provider?: string;
  providerPaymentId?: string;
  status: PaymentStatus;
  statusHistory: Array<{ status: PaymentStatus; at: string; reason?: string }>; 
  authorizedAt?: string;
  capturedAt?: string;
  refundedAt?: string;
  refundedAmount: number;
  fees?: number;
  netAmount?: number;
  paymentDetailsSnapshot?: any;
  billing?: { name?: string; email?: string; address?: string };
  attempts: number;
  refunds: Array<{ id: string; amount: number; providerRefundId?: string; status?: string; reason?: string; createdAt?: string }>; 
  gatewayResponseRaw?: any;
  idempotencyKey?: string;
  metadata?: any;
  createdAt?: string;
  updatedAt?: string;

  constructor(
    saleId: string,
    businessId: string,
    amount: number,
    currency: string,
    method: string,
    provider?: string,
    id?: string,
  ) {
    this.id = id;
    this.saleId = saleId;
    this.businessId = businessId;
    this.amount = amount;
    this.currency = currency;
    this.method = method;
    this.provider = provider;
    this.status = "pending";
    this.statusHistory = [{ status: this.status, at: new Date().toISOString() }];
    this.refundedAmount = 0;
    this.attempts = 0;
    this.refunds = [];
  }

  public mapToPrimitives() {
    return {
      id: this.id,
      saleId: this.saleId,
      businessId: this.businessId,
      amount: this.amount,
      currency: this.currency,
      method: this.method,
      provider: this.provider,
      providerPaymentId: this.providerPaymentId,
      status: this.status,
      statusHistory: this.statusHistory,
      authorizedAt: this.authorizedAt,
      capturedAt: this.capturedAt,
      refundedAt: this.refundedAt,
      refundedAmount: this.refundedAmount,
      fees: this.fees,
      netAmount: this.netAmount,
      paymentDetailsSnapshot: this.paymentDetailsSnapshot,
      billing: this.billing,
      attempts: this.attempts,
      refunds: this.refunds,
      gatewayResponseRaw: this.gatewayResponseRaw,
      idempotencyKey: this.idempotencyKey,
      metadata: this.metadata,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
