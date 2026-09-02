import { Payment } from "./Payment";

export interface PaymentRepository {
  save(payment: Payment): Promise<void>;
  getById(id: string): Promise<Payment | null>;
  findBySaleId(saleId: string): Promise<Payment | null>;
  update(payment: Payment): Promise<void>;
}
