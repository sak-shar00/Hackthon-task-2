import { z } from "zod";

export const step3Schema = z.object({
  pinCode: z
    .string()
    .regex(/^\d{6}$/, "Invalid PIN Code"),

  state: z.string().min(2, "State required"),

  city: z.string().min(2, "City required"),

  address: z
    .string()
    .min(10, "Address too short")
    .max(120, "Address too long"),

  guardianName: z
    .string()
    .min(2, "Guardian name required")
    .regex(/^[A-Za-z ]+$/, "Only letters allowed"),

  guardianMobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid mobile number"),

  paymentPlan: z.enum(["Quarterly", "Half-Yearly", "Annual"]),

  paymentMode: z.enum(["UPI", "Card", "NetBanking"]),
});
