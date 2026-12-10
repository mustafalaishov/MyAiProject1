import { z } from "zod";
import { CATEGORIES, CONDITIONS, CURRENCIES, REGIONS, SORTS, TYPES } from "./constants";
const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
const text = (min: number, max: number) => z.string().transform(clean).pipe(z.string().min(min).max(max));
export const phoneSchema = z.string().transform((s) => s.replace(/\D/g, "")).pipe(z.string().min(7, "Invalid phone").max(15, "Invalid phone"));
export const passwordSchema = z.string().min(10, "Min 10 characters").max(100)
  .regex(/[a-z]/, "Add a lowercase letter").regex(/[A-Z]/, "Add an uppercase letter").regex(/\d/, "Add a digit");
export const registerSchema = z.object({
  firstName: text(1, 50), lastName: text(1, 50),
  email: z.string().trim().toLowerCase().email().max(254), password: passwordSchema,
});
export const loginSchema = z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(1).max(100) });
const money = z.coerce.number().int().min(0).max(100_000_000);
export const listingSchema = z.object({
  title: text(3, 120), description: text(10, 4000),
  price: money, originalPrice: money.nullish(),
  currency: z.enum(CURRENCIES), type: z.enum(TYPES), condition: z.enum(CONDITIONS),
  region: z.enum(REGIONS), category: z.enum(CATEGORIES), phone: phoneSchema,
}).refine((d) => d.originalPrice == null || d.originalPrice > d.price, { path: ["originalPrice"], message: "Must exceed price" });
export const listingPatchSchema = listingSchema.innerType().partial().extend({ status: z.enum(["ACTIVE", "HIDDEN", "SOLD"]).optional() });
export const searchSchema = z.object({
  q: z.string().max(100).optional(), region: z.enum(REGIONS).optional().catch(undefined),
  category: z.enum(CATEGORIES).optional().catch(undefined), type: z.enum(TYPES).optional().catch(undefined),
  condition: z.enum(CONDITIONS).optional().catch(undefined), sort: z.enum(SORTS).catch("newest"),
  min: z.coerce.number().int().min(0).optional().catch(undefined), max: z.coerce.number().int().min(0).optional().catch(undefined),
  page: z.coerce.number().int().min(1).max(1000).catch(1),
});
