import { z } from "zod";

export const createCustomFurnitureRequestSchema = z.object({
  customerName: z.string().min(2).max(150),
  email: z.string().email(),
  phone: z.string().min(5).max(30),
  whatsapp: z.string().max(30).optional(),
  city: z.string().min(2).max(100),
  furnitureType: z.string().min(1).max(100),
  style: z.string().max(100).optional(),
  material: z.string().max(100).optional(),
  color: z.string().max(100).optional(),
  finish: z.string().max(100).optional(),
  width: z.number().positive().optional(),
  height: z.number().positive().optional(),
  depth: z.number().positive().optional(),
  budgetRange: z.string().max(100).optional(),
  projectDescription: z.string().max(5000).optional(),
  referenceImages: z.array(z.string()).max(5).optional(),
  preferredContactMethod: z.enum(["phone", "whatsapp", "email"]).optional(),
});

export const updateCustomFurnitureStatusSchema = z.object({
  status: z.enum(["new", "reviewing", "contacted", "quoted", "approved", "rejected", "completed"]),
});
