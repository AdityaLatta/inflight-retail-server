import { z } from "zod";
import mongoose from "mongoose";

// Custom Zod validator for MongoDB ObjectId
const objectId = z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
  message: "Invalid ObjectId",
});

export const getAllDutyFreeSchema = z.object({
  query: z.object({
    category: z.string().optional(),
  }).optional(),
});

export const getDutyFreeByIdSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});
