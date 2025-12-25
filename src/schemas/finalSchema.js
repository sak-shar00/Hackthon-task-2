import { z } from "zod";
import { step1Schema } from "./step1Schema";
import { step2Schema } from "./step2Schema";
import { step3Schema } from "./step3Schema";

// Combine all schemas for final validation
export const finalSchema = z.object({
  // Step 1 - Personal Details
  fullName: step1Schema.shape.fullName,
  email: step1Schema.shape.email,
  mobile: step1Schema.shape.mobile,
  class: step1Schema.shape.class,
  board: step1Schema.shape.board,
  language: step1Schema.shape.language,

  // Step 2 - Academic Details
  subjects: step2Schema.shape.subjects,
  examGoal: step2Schema.shape.examGoal,
  weeklyHours: step2Schema.shape.weeklyHours,
  scholarship: step2Schema.shape.scholarship,
  percentage: step2Schema.shape.percentage,
  achievements: step2Schema.shape.achievements,

  // Step 3 - Address & Guardian
  pinCode: step3Schema.shape.pinCode,
  state: step3Schema.shape.state,
  city: step3Schema.shape.city,
  address: step3Schema.shape.address,
  guardianName: step3Schema.shape.guardianName,
  guardianMobile: step3Schema.shape.guardianMobile,
  paymentPlan: step3Schema.shape.paymentPlan,
  paymentMode: step3Schema.shape.paymentMode,
});
