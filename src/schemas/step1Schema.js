import { z } from "zod";

export const step1Schema = z.object({
  fullName: z
    .string()
    .min(2, "Name too short")
    .max(60)
    .regex(/^[A-Za-z ]+$/, "Only letters allowed"),

  email: z.string().email("Invalid email"),

  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid Indian mobile number"),

  class: z.enum(["9", "10", "11", "12"]),

  board: z.enum(["CBSE", "ICSE", "State Board"]),

  language: z.enum(["English", "Hindi", "Hinglish"]),
});

