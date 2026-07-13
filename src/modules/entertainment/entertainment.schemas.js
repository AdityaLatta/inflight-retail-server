import { z } from "zod";
import mongoose from "mongoose";

// Custom Zod validator for MongoDB ObjectId
const objectId = z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
  message: "Invalid ObjectId",
});

export const getAllEntertainmentSchema = z.object({
  query: z.object({
    category: z.string().optional(),
  }).optional(),
});

export const getEntertainmentByIdSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});
