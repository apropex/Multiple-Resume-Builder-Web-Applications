import { Types } from "mongoose";

export function toMongoId(id: string | Types.ObjectId): Types.ObjectId {
  // If already a valid ObjectId instance, return as it is
  if (id instanceof Types.ObjectId) {
    return id;
  }

  // Otherwise, check and convert from string
  if (typeof id === "string") {
    if (!Types.ObjectId.isValid(id)) {
      throw new Error("Invalid MongoDB ObjectId string");
    }
    return new Types.ObjectId(id);
  }

  throw new Error("ID must be a string or ObjectId");
}
