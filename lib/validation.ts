import { z } from "zod";

const phoneRegex = /^[+]?[\d\s()-]{10,16}$/;
const emailSchema = z.string().trim().min(1, "Please enter your email address.").email("Enter a valid email address.");

export const newsletterSchema = z.object({
  email: emailSchema,
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;

const nameSchema = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(80, "Name must be 80 characters or fewer.");

const phoneSchema = z
  .string()
  .trim()
  .min(1, "Please enter a phone number.")
  .regex(phoneRegex, "Enter a valid phone number (10–15 digits).");

const consentSchema = z.boolean().refine((value) => value, {
  message: "Please agree to the privacy note before continuing.",
});

export const contactSubjects = [
  "General enquiry",
  "Adoption or sponsorship",
  "Donation or 80G receipt",
  "Volunteering",
  "Planning a visit",
  "CSR partnership",
  "Media & press",
] as const;

export const contactSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: z.string().trim().max(20, "Phone number is too long.").optional().or(z.literal("")),
  subject: z.enum(contactSubjects, { message: "Please choose a subject." }),
  message: z
    .string()
    .trim()
    .min(15, "Please share at least a sentence or two about your enquiry.")
    .max(1000, "Please keep your message under 1,000 characters."),
  consent: consentSchema,
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const volunteerRoles = [
  "Community feeding",
  "Barn care & grooming",
  "Veterinary support",
  "Photography & storytelling",
  "Event seva",
  "Digital & professional skills",
] as const;

export const availabilityOptions = [
  "Weekday mornings",
  "Weekday evenings",
  "Saturdays",
  "Sundays",
  "Remote / flexible",
] as const;

export const volunteerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  role: z.enum(volunteerRoles, { message: "Please choose a volunteer role." }),
  availability: z.enum(availabilityOptions, { message: "Please choose your availability." }),
  city: z.string().trim().min(2, "Please enter your city.").max(80, "City name is too long."),
  experience: z
    .string()
    .trim()
    .max(600, "Please keep this under 600 characters.")
    .optional()
    .or(z.literal("")),
  consent: consentSchema,
});

export type VolunteerFormValues = z.infer<typeof volunteerSchema>;

export const adoptionSchemas = [
  "Friend of the Herd — ₹1,000/month",
  "Adopt a Cow — ₹3,000/month",
  "Guardian Angel — ₹4,500/month",
] as const;

export const adoptSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  city: z.string().trim().min(2, "Please enter your city.").max(80, "City name is too long."),
  cowPreference: z.string().trim().max(80, "That name is too long.").optional().or(z.literal("")),
  plan: z.enum(adoptionSchemas, { message: "Please choose a sponsorship plan." }),
  message: z
    .string()
    .trim()
    .max(600, "Please keep this under 600 characters.")
    .optional()
    .or(z.literal("")),
  updates: z.boolean().optional(),
  consent: consentSchema,
});

export type AdoptFormValues = z.infer<typeof adoptSchema>;

export const donationFrequencies = ["one-time", "monthly"] as const;
export type DonationFrequency = (typeof donationFrequencies)[number];

export const donationSchema = z.object({
  amount: z
    .number({ message: "Please enter a donation amount." })
    .min(100, "Please donate at least ₹100.")
    .max(500000, "For donations above ₹5,00,000, please contact us directly."),
  frequency: z.enum(donationFrequencies),
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  pan: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{5}[0-9]{4}[A-Z]$/, "Enter a valid PAN, or leave it blank.")
    .optional()
    .or(z.literal("")),
  consent: consentSchema,
});

export type DonationFormValues = z.infer<typeof donationSchema>;

export const visitorGroups = ["Family", "Individual", "School group", "College group", "Corporate group"] as const;

export const visitSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  date: z.string().min(1, "Please choose a preferred visit date."),
  time: z.enum(["Morning (7–11 am)", "Evening (4–6:30 pm)"], { message: "Please choose a visiting window." }),
  groupSize: z
    .number({ message: "Please enter the number of visitors." })
    .min(1, "At least one visitor is required.")
    .max(60, "For groups above 60, please call us directly."),
  groupType: z.enum(visitorGroups, { message: "Please choose a visitor type." }),
  needs: z.string().trim().max(600, "Please keep this under 600 characters.").optional().or(z.literal("")),
  consent: consentSchema,
});

export type VisitFormValues = z.infer<typeof visitSchema>;

export const enquirySchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  product: z.string().trim().min(1, "Please choose a product."),
  message: z.string().trim().max(500, "Please keep this under 500 characters.").optional().or(z.literal("")),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;