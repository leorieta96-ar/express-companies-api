import mongoose, { Schema, Document } from "mongoose";

export interface ISaleItem {
  productId: string;
  productNameSnapshot: string;
  productPriceSnapshot: number;
  quantity: number;
  subtotal: number;
}

export interface ISale extends Document {
  businessId: string;
  sellerId?: string;
  client?: any;
  items: ISaleItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
  status: string;
  paymentMethod?: string;
  notes?: string;
  created_at: string;
}

const SaleItemSchema = new Schema({
  productId: { type: String, required: true },
  productNameSnapshot: { type: String, required: true },
  productPriceSnapshot: { type: Number, required: true },
  quantity: { type: Number, required: true },
  subtotal: { type: Number, required: true },
});

const SaleSchema = new Schema({
  businessId: { type: String, required: true },
  sellerId: { type: String },
  client: { type: Object },
  items: { type: [SaleItemSchema], required: true },
  subtotal: { type: Number, required: true },
  tax: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  total: { type: Number, required: true },
  currency: { type: String, default: "USD" },
  status: { type: String, default: "pending" },
  paymentMethod: { type: String },
  paymentId: { type: String },
  notes: { type: String },
  created_at: { type: String, default: Date.now().toString() },
});

export const SaleModel = mongoose.model<ISale>("Sale", SaleSchema);
