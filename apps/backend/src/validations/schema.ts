import { z } from "zod";

export const createContactSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  company: z.string().trim().min(1, "Company is required"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone is required")
    .regex(/^[0-9+\-\s()]{7,20}$/, "Invalid phone number"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email address"),
  message: z.string().trim().min(1, "Message is required"),
});

export type CreateContactInput = z.infer<typeof createContactSchema>;
