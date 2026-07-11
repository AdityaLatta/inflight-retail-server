import mongoose from "mongoose";

const entertainmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["movies", "shows"],
      required: true,
      index: true,
    },
    genre: { type: String },
    duration: { type: String },
    image: { type: String },
    badge: { type: String },
  },
  { timestamps: true }
);

export const Entertainment = mongoose.model("Entertainment", entertainmentSchema);
