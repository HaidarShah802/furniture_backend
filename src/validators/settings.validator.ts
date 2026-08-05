import { z } from "zod";

export const updateSettingsSchema = z.object({
  storeName: z.string().max(200).optional(),
  phone: z.string().max(30).optional().nullable(),
  whatsapp: z.string().max(30).optional().nullable(),
  email: z.string().email().optional().nullable(),
  address: z.string().optional().nullable(),
  facebook: z.string().optional().nullable(),
  instagram: z.string().optional().nullable(),
  logo: z.string().optional().nullable(),
});
