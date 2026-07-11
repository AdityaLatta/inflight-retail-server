import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["hot_meals", "snacks", "drinks"],
      required: true,
      index: true,
    },
    price: { type: String, required: true }, // e.g., "$12.00" or "Complimentary"
    image: { type: String },
    badge: { type: String }, // e.g., "Trending"
  },
  { timestamps: true }
);

export const Food = mongoose.model("Food", foodSchema);
