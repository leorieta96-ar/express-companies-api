import mongoose, { Schema, Document } from "mongoose";

export interface IBusiness extends Document {
  id: string;
  name: string;
  description: string;
  created_at: string;
  ownerId: string;
}

const BusinessSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  created_at: { type: String, default: Date.now().toString() },
});

export const BusinessModel = mongoose.model<IBusiness>("Business", BusinessSchema);
