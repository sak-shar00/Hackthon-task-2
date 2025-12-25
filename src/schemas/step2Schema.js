import { z } from "zod";

export const step2Schema = z
  .object({
    subjects: z.array(z.string()).min(1, "Select subjects"),

    examGoal: z.enum([
      "Board Excellence",
      "Concept Mastery",
      "Competitive Prep",
    ]),

    weeklyHours: z
      .number()
      .min(1, "Minimum 1 hour")
      .max(40, "Maximum 40 hours"),

    scholarship: z.boolean(),

    percentage: z
      .number()
      .min(0)
      .max(100)
      .optional(),

    achievements: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.scholarship) {
        return data.percentage !== undefined;
      }
      return true;
    },
    {
      message: "Percentage required for scholarship",
      path: ["percentage"],
    }
  );
