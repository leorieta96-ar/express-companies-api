import mongoose, { Schema, Document } from "mongoose";

export interface IStatusHistory {
  status: string;
  at: string;
  reason?: string;
}

export interface IRefund {
  id: string;
  amount: number;
  providerRefundId?: string;
  status?: string;
  reason?: string;
  createdAt?: string;
}

export interface IPayment extends Document {
  saleId: string;
  businessId: string;
  amount: number;
  currency: string;
  method: string;
  provider?: string;
  providerPaymentId?: string;
  status: string;
  statusHistory: IStatusHistory[];
  refundedAmount: number;
  fees?: number;
  netAmount?: number;
  paymentDetailsSnapshot?: any;
  billing?: any;
  attempts: number;
  refunds: IRefund[];
  gatewayResponseRaw?: any;
  idempotencyKey?: string;
  metadata?: any;
  created_at?: string;
  updated_at?: string;
}

const StatusHistorySchema = new Schema({
  status: { type: String, required: true },
  at: { type: String, required: true },
  reason: { type: String },
});

const RefundSchema = new Schema({
  id: { type: String, required: true },
  amount: { type: Number, required: true },
  providerRefundId: { type: String },
  status: { type: String },
  reason: { type: String },
  createdAt: { type: String },
});

const PaymentSchema = new Schema({
  saleId: { type: String, required: true, unique: true },
  businessId: { type: String, required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: "USD" },
  method: { type: String, required: true },
  provider: { type: String },
  providerPaymentId: { type: String },
  status: { type: String, default: "pending" },
  statusHistory: { type: [StatusHistorySchema], default: [] },
  refundedAmount: { type: Number, default: 0 },
  fees: { type: Number },
  netAmount: { type: Number },
  paymentDetailsSnapshot: { type: Object },
  billing: { type: Object },
  attempts: { type: Number, default: 0 },
  refunds: { type: [RefundSchema], default: [] },
  gatewayResponseRaw: { type: Object },
  idempotencyKey: { type: String },
  metadata: { type: Object },
  created_at: { type: String, default: Date.now().toString() },
  updated_at: { type: String, default: Date.now().toString() },
});

export const PaymentModel = mongoose.model<IPayment>("Payment", PaymentSchema);
