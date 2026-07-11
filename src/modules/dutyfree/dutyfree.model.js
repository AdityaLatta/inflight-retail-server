import mongoose from "mongoose";

const dutyFreeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["perfumes", "electronics", "accessories", "liquor"],
      required: true,
      index: true,
    },
    price: { type: String, required: true }, // e.g., "$120.00"
    image: { type: String },
    badge: { type: String },
  },
  { timestamps: true }
);

export const DutyFree = mongoose.model("DutyFree", dutyFreeSchema);
