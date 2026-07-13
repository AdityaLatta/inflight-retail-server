import { z } from "zod";

const orderItemSchema = z.object({
  id: z.string().min(1, "Item id is required"),
  name: z.string().min(1, "Item name is required"),
  price: z.string().min(1, "Item price is required"),
  quantity: z.number().int().min(1, "Quantity must be at least 1"),
});

export const createOrderSchema = z.object({
  body: z.object({
    items: z.array(orderItemSchema).min(1, "Order must have at least one item"),
    totalAmount: z.number().min(0, "Total amount cannot be negative"),
  }),
});
