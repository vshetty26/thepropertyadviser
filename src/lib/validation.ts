import { z } from "zod";

export const phoneSchema = z
  .string()
  .regex(/^(\+91)?[6-9]\d{9}$/, "Invalid Indian phone number");

export const leadSchema = z.object({
  name: z.string().min(1).max(100),
  phone: phoneSchema,
  email: z.string().email().optional().or(z.literal("")),
  budget: z.string().max(50).optional(),
  areas: z.array(z.string()).optional(),
  bhk: z.array(z.string()).optional(),
  propertyType: z.enum(["NEW_PROJECT", "RESALE", "RENTAL", "COMMERCIAL"]).optional(),
  purpose: z.enum(["BUY", "RENT", "INVEST"]).optional(),
  timeline: z
    .enum([
      "WITHIN_1_MONTH",
      "WITHIN_3_MONTHS",
      "WITHIN_6_MONTHS",
      "WITHIN_1_YEAR",
      "JUST_LOOKING",
    ])
    .optional(),
  needsLoan: z.boolean().optional(),
});

export const siteVisitSchema = z.object({
  propertyName: z.string().min(1),
  name: z.string().min(1),
  phone: phoneSchema,
  preferredDate: z.string().datetime(),
  preferredSlot: z.enum(["MORNING_10_12", "AFTERNOON_12_3", "EVENING_3_7"]),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must consent to store your contact details",
  }),
});

export const contactFormSchema = z.object({
  name: z.string().min(1).max(100),
  phone: phoneSchema,
  email: z.string().email().optional().or(z.literal("")),
  message: z.string().min(1).max(1000),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must consent to store your contact details",
  }),
});

export const chatMessageSchema = z.object({
  conversationId: z.string().optional(),
  message: z.string().min(1).max(2000),
  leadId: z.string().optional(),
  channel: z.enum(["WEB_CHAT", "WHATSAPP"]),
});

export function normalizePhone(phone: string): string {
  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, "");

  // If starts with 91, prepend +, else if 10 digits, prepend +91
  if (digits.startsWith("91") && digits.length === 12) {
    return `+${digits}`;
  } else if (digits.length === 10) {
    return `+91${digits}`;
  }

  return `+${digits}`;
}
