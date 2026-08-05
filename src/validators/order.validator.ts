import { z } from "zod";

export const updateOrderStatusSchema = z.object({
  orderStatus: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]),
  paymentStatus: z.enum(["pending", "paid", "failed", "refunded"]).optional(),
});
