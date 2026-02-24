import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  id: string;
  name: string;
  email: string;
  created_at: string;
  businessId: mongoose.Types.ObjectId;
  role: "admin" | "employed";
}

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  created_at: { type: String, default: Date.now().toString() },
  pass: { type: String, required: true },
  businessId: { type: Schema.Types.ObjectId, ref: "Business", required: true },
  role: {
    type: String,
    enum: ["superadmin", "admin", "employed"],
    required: true,
  },
});

export const UserModel = mongoose.model<IUser>("User", UserSchema);
