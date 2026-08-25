import { z } from "zod";

export const createOrderSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters").max(150),
  phone: z.string().min(5, "Phone must be at least 5 characters").max(30),
  email: z.string().email("Valid email is required"),
  city: z.string().min(2, "City must be at least 2 characters").max(100),
  address: z.string().min(5, "Address must be at least 5 characters"),
  postalCode: z.string().optional(),
  notes: z.string().optional(),
  paymentMethod: z.enum(["cod", "bank_transfer"]),
  receiptImage: z.string().optional(),
});

export const trackOrderSchema = z.object({
  orderNumber: z.string().min(1, "Order number is required"),
  identifier: z.string().min(1, "Phone or email is required"),
});
