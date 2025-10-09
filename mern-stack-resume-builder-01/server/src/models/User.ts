import { model, Schema } from "mongoose";
import type { iUser } from "../interfaces";

const UserSchema = new Schema<iUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    profileImageUrl: { type: String, default: null },
  },
  { timestamps: true }
);

// Automatically remove password from JSON responses
UserSchema.set("toJSON", {
  transform: (_doc, ret) => {
    delete ret.password;
    return ret;
  },
});

UserSchema.set("toObject", {
  transform: (_doc, ret) => {
    delete ret.password;
    return ret;
  },
});

export const User = model<iUser>("User", UserSchema);
