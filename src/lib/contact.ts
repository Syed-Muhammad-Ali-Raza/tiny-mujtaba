import { z } from "zod";

/**
 * Shared validation for the contact form and API route.
 * `companyWebsite` is a honeypot: real visitors leave it empty.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(80),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  brand: z.string().trim().min(2, "Please tell us the brand name.").max(100),
  collaborationType: z.string().min(1, "Please choose a collaboration type."),
  budgetRange: z.string().min(1, "Please choose a budget range."),
  message: z.string().trim().min(20, "A little more detail helps us prepare a thoughtful reply.").max(4000),
  companyWebsite: z.string().max(0).default(""),
});

/** The form's editable shape (honeypot can be omitted by bots). */
export type ContactFormInput = z.input<typeof contactSchema>;

/** The validated server-side shape, after Zod applies defaults. */
export type ContactInput = z.infer<typeof contactSchema>;
