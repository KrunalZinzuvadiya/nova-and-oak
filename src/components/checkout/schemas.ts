import { z } from "zod";

const digits = (v: string) => v.replace(/\D/g, "");

export const contactSchema = z.object({
  email: z.email("Enter a valid email address"),
  phone: z
    .string()
    .transform((v) => digits(v).replace(/^91(?=\d{10}$)/, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number")),
  marketing: z.boolean(),
});

export const shippingSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  address: z.string().trim().min(6, "Enter your street address"),
  apartment: z.string().trim().optional(),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().min(2, "Choose a state"),
  pin: z.string().regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit PIN code"),
  method: z.enum(["standard", "express"]),
});

function validExpiry(v: string) {
  const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(v);
  if (!m) return false;
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
}

export const cardSchema = z.object({
  method: z.literal("card"),
  cardName: z.string().trim().min(2, "Name on card is required"),
  cardNumber: z.string().refine((v) => /^\d{16}$/.test(digits(v)), "Enter a 16-digit card number"),
  expiry: z.string().refine(validExpiry, "Use a future date as MM/YY"),
  cvc: z.string().regex(/^\d{3,4}$/, "3 or 4 digits"),
});

export const upiSchema = z.object({
  method: z.literal("upi"),
  upiId: z.string().regex(/^[\w.-]{2,}@[a-zA-Z]{2,}$/, "Enter a valid UPI ID, e.g. name@okbank"),
});

export const codSchema = z.object({ method: z.literal("cod") });

export const paymentSchema = z.discriminatedUnion("method", [cardSchema, upiSchema, codSchema]);

export type CardValues = z.infer<typeof cardSchema>;
export type UpiValues = z.infer<typeof upiSchema>;

export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;
export type ShippingValues = z.infer<typeof shippingSchema>;
export type PaymentValues = z.infer<typeof paymentSchema>;

export const states = [
  "Andhra Pradesh", "Assam", "Bihar", "Chandigarh", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jammu & Kashmir", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Odisha", "Puducherry",
  "Punjab", "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

export const EXPRESS_FEE = 299;
