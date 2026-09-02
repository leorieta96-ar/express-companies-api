import { PaymentRepository } from "../domain/PaymentRepository";
import { Payment } from "../domain/Payment";
import { PaymentModel } from "./PaymentModel";
import { SaleModel } from "./SaleModel";

export class MongoPaymentRepository implements PaymentRepository {
  async save(payment: Payment): Promise<void> {
    const doc = new PaymentModel({
      saleId: payment.saleId,
      businessId: payment.businessId,
      amount: payment.amount,
      currency: payment.currency,
      method: payment.method,
      provider: payment.provider,
      providerPaymentId: payment.providerPaymentId,
      status: payment.status,
      statusHistory: payment.statusHistory,
      refundedAmount: payment.refundedAmount,
      fees: payment.fees,
      netAmount: payment.netAmount,
      paymentDetailsSnapshot: payment.paymentDetailsSnapshot,
      billing: payment.billing,
      attempts: payment.attempts,
      refunds: payment.refunds,
      gatewayResponseRaw: payment.gatewayResponseRaw,
      idempotencyKey: payment.idempotencyKey,
      metadata: payment.metadata,
      created_at: payment.createdAt ?? Date.now().toString(),
      updated_at: payment.updatedAt ?? Date.now().toString(),
    });

    const saved = await doc.save();
    const mapped = this.mapToDomain(saved);
    payment.id = mapped.id;

    // If payment created successfully, link it to the sale (one-to-one)
    try {
      if (payment.saleId && mapped.id) {
        await SaleModel.findByIdAndUpdate(payment.saleId, { paymentId: mapped.id });
      }
    } catch (e) {
      // non-fatal: log or ignore; repository shouldn't throw for linking failure here
    }
  }

  async getById(id: string): Promise<Payment | null> {
    const doc = await PaymentModel.findById(id);
    if (!doc) return null;
    return this.mapToDomain(doc);
  }

  async findBySaleId(saleId: string): Promise<Payment | null> {
    const doc = await PaymentModel.findOne({ saleId });
    if (!doc) return null;
    return this.mapToDomain(doc);
  }

  async update(payment: Payment): Promise<void> {
    await PaymentModel.findByIdAndUpdate(payment.id, {
      status: payment.status,
      statusHistory: payment.statusHistory,
      refundedAmount: payment.refundedAmount,
      fees: payment.fees,
      netAmount: payment.netAmount,
      paymentDetailsSnapshot: payment.paymentDetailsSnapshot,
      billing: payment.billing,
      attempts: payment.attempts,
      refunds: payment.refunds,
      gatewayResponseRaw: payment.gatewayResponseRaw,
      idempotencyKey: payment.idempotencyKey,
      metadata: payment.metadata,
      updated_at: new Date().toISOString(),
    });
  }

  private mapToDomain(doc: any): Payment {
    const payment = new Payment(doc.saleId, doc.businessId, doc.amount, doc.currency, doc.method, doc.provider, doc._id ? doc._id.toString() : undefined);
    payment.providerPaymentId = doc.providerPaymentId;
    payment.status = doc.status;
    payment.statusHistory = doc.statusHistory ?? [];
    payment.refundedAmount = doc.refundedAmount ?? 0;
    payment.fees = doc.fees;
    payment.netAmount = doc.netAmount;
    payment.paymentDetailsSnapshot = doc.paymentDetailsSnapshot;
    payment.billing = doc.billing;
    payment.attempts = doc.attempts ?? 0;
    payment.refunds = doc.refunds ?? [];
    payment.gatewayResponseRaw = doc.gatewayResponseRaw;
    payment.idempotencyKey = doc.idempotencyKey;
    payment.metadata = doc.metadata;
    payment.createdAt = doc.created_at;
    payment.updatedAt = doc.updated_at;
    return payment;
  }
}
