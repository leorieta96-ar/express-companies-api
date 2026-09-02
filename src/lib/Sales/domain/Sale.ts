import { SaleItem } from "./SaleItem";

export class Sale {
  id?: string;
  businessId: string;
  sellerId?: string;
  client?: { name?: string; email?: string; documentId?: string };
  items: SaleItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
  status: "pending" | "completed" | "cancelled" | "refunded";
  paymentMethod?: string;
  paymentId?: string;
  notes?: string;
  createdAt?: string;

  constructor(
    businessId: string,
    items: SaleItem[],
    currency = "USD",
    sellerId?: string,
    client?: { name?: string; email?: string; documentId?: string },
    tax = 0,
    discount = 0,
    paymentMethod?: string,
    notes?: string,
    createdAt?: string,
    id?: string,
  ) {
    this.id = id;
    this.businessId = businessId;
    this.sellerId = sellerId;
    this.client = client;
    this.items = items;
    this.subtotal = items.reduce((s, i) => s + i.subtotal, 0);
    this.tax = tax;
    this.discount = discount;
    this.total = Math.max(0, this.subtotal + this.tax - this.discount);
    this.currency = currency;
    this.status = "pending";
    this.paymentMethod = paymentMethod;
    this.notes = notes;
    this.createdAt = createdAt;
  }

  public mapToPrimitives() {
    return {
      id: this.id,
      businessId: this.businessId,
      sellerId: this.sellerId,
      client: this.client,
      items: this.items.map((i) => i.mapToPrimitives()),
      subtotal: this.subtotal,
      tax: this.tax,
      discount: this.discount,
      total: this.total,
      currency: this.currency,
      status: this.status,
      paymentMethod: this.paymentMethod,
      notes: this.notes,
      createdAt: this.createdAt,
    };
  }
}
