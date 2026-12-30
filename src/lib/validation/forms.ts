import { z } from "zod";
import { SERVICE_TITLES } from "@/data/services";

export const ENQUIRY_SERVICE_OPTIONS = [
  ...SERVICE_TITLES,
  "Multiple Services / Not Sure Yet",
] as const;

export const PREFERRED_CONTACT_CHANNELS = [
  "WhatsApp",
  "Email",
  "Either WhatsApp or Email",
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  businessName: z
    .string()
    .trim()
    .max(160, "Business or brand name must be 160 characters or fewer.")
    .optional()
    .default(""),
  service: z
    .string()
    .trim()
    .refine(
      (val) => (ENQUIRY_SERVICE_OPTIONS as readonly string[]).includes(val),
      "Please select a service of interest.",
    ),
  projectDescription: z
    .string()
    .trim()
    .min(
      20,
      "Please share a brief overview of your project (at least 20 characters).",
    )
    .max(3000, "Project description must be 3,000 characters or fewer."),
  budget: z
    .string()
    .trim()
    .max(120, "Budget note must be 120 characters or fewer.")
    .optional()
    .default(""),
  additionalInfo: z
    .string()
    .trim()
    .max(1500, "Additional information must be 1,500 characters or fewer.")
    .optional()
    .default(""),
  /** Hidden honeypot field — must stay empty for real visitors */
  website: z.string().max(200).optional().default(""),
});

export type EnquiryPayload = z.infer<typeof enquirySchema>;

export const consultationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  whatsappNumber: z
    .string()
    .trim()
    .max(40, "Phone or WhatsApp number must be 40 characters or fewer.")
    .optional()
    .default(""),
  businessName: z
    .string()
    .trim()
    .max(160, "Business or brand name must be 160 characters or fewer.")
    .optional()
    .default(""),
  serviceFocus: z
    .string()
    .trim()
    .refine(
      (val) => (ENQUIRY_SERVICE_OPTIONS as readonly string[]).includes(val),
      "Please select the primary focus for your consultation.",
    ),
  preferredChannel: z.enum(PREFERRED_CONTACT_CHANNELS, {
    errorMap: () => ({ message: "Please choose your preferred contact method." }),
  }),
  preferredTimeframe: z
    .string()
    .trim()
    .min(3, "Please let us know your preferred days or general timeframe.")
    .max(200, "Preferred timeframe must be 200 characters or fewer."),
  goals: z
    .string()
    .trim()
    .min(
      20,
      "Please briefly describe what you would like to discuss (at least 20 characters).",
    )
    .max(2500, "Goals description must be 2,500 characters or fewer."),
  /** Hidden honeypot field — must stay empty for real visitors */
  website: z.string().max(200).optional().default(""),
});

export type ConsultationPayload = z.infer<typeof consultationSchema>;

export function extractFieldErrors(
  error: z.ZodError,
): Record<string, string> {
  const flattened = error.flatten().fieldErrors;
  const result: Record<string, string> = {};

  for (const [key, messages] of Object.entries(flattened)) {
    if (messages && messages.length > 0 && messages[0]) {
      result[key] = messages[0];
    }
  }

  return result;
}
