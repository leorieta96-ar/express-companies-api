import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  id: string;
  name: string;
  price: number;
  description: string;
  businessId: string;
  stock: number;
  images: string[];
  cost: number;
  code: string;
  created_at: string;
}

const ProductSchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  businessId: { type: String, required: true },
  stock: { type: Number, required: true },
  images: { type: [String], default: [] },
  cost: { type: Number, required: true },
  code: { type: String, required: true },
  created_at: { type: String, default: Date.now().toString() },
});

export const ProductModel = mongoose.model<IProduct>("Product", ProductSchema);
