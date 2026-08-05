import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().min(1, "Name is required").max(150),
  slug: z.string().optional(),
  image: z.string().optional().nullable(),
});

export const updateCategorySchema = createCategorySchema.partial();
