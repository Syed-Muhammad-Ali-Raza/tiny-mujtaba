import { z } from "zod";
import { budgetRanges, collaborationOptions } from "@/config/site";

const noLineBreaks = (value: string) => !/[\r\n]/.test(value);

/**
 * Shared validation for the contact form and API route.
 * `companyWebsite` is a honeypot: real visitors leave it empty.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please tell us your name.")
    .max(80)
    .refine(noLineBreaks, "Name cannot contain line breaks."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160)
    .refine(noLineBreaks, "Email cannot contain line breaks."),
  brand: z
    .string()
    .trim()
    .min(2, "Please tell us the brand name.")
    .max(100)
    .refine(noLineBreaks, "Brand cannot contain line breaks."),
  collaborationType: z
    .string()
    .min(1, "Please choose a collaboration type.")
    .refine(
      (value) =>
        collaborationOptions.includes(value as (typeof collaborationOptions)[number]),
      "Please choose a valid collaboration type.",
    ),
  budgetRange: z
    .string()
    .min(1, "Please choose a budget range.")
    .refine(
      (value) => budgetRanges.includes(value as (typeof budgetRanges)[number]),
      "Please choose a valid budget range.",
    ),
  message: z.string().trim().min(20, "A little more detail helps us prepare a thoughtful reply.").max(4000),
  companyWebsite: z.string().max(200).default(""),
});

/** The form's editable shape (honeypot can be omitted by bots). */
export type ContactFormInput = z.input<typeof contactSchema>;

/** The validated server-side shape, after Zod applies defaults. */
export type ContactInput = z.infer<typeof contactSchema>;
