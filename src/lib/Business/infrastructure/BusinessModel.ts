import mongoose, { Schema, Document } from "mongoose";

export interface IBusiness extends Document {
  id: string;
  name: string;
  description: string;
  created_at: Date;
  ownerId: string;
}

const BusinessSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  ownerId: { type: Schema.Types.ObjectId, ref: "User" },
  created_at: { type: Date, default: Date.now },
});

export const BusinessModel = mongoose.model<IBusiness>(
  "Business",
  BusinessSchema,
);
