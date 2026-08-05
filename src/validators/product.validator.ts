import { z } from "zod";

const imageSchema = z.object({
  image: z.string().url(),
  isPrimary: z.boolean(),
});

const variantSchema = z.object({
  color: z.string().optional(),
  material: z.string().optional(),
  size: z.string().optional(),
  price: z.number().positive(),
  stock: z.number().int().min(0),
});

export const createProductSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  slug: z.string().optional(),
  description: z.string().optional(),
  price: z.number().positive("Price must be positive"),
  salePrice: z.number().positive().optional().nullable(),
  stock: z.number().int().min(0, "Stock cannot be negative"),
  status: z.enum(["active", "draft", "archived"]).default("draft"),
  featured: z.boolean().default(false),
  categoryId: z.string().uuid("Valid category ID is required"),
  images: z.array(imageSchema).optional(),
  variants: z.array(variantSchema).optional(),
});

export const updateProductSchema = createProductSchema.partial();
