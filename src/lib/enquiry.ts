import { z } from "zod";

// Accepts 03XXXXXXXXX, +923XXXXXXXXX, 923XXXXXXXXX (spaces/dashes ok) and stores 03XXXXXXXXX.
const phoneSchema = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s\-()]/g, ""))
  .refine((value) => /^(?:\+92|92|0)3\d{9}$/.test(value), "Enter a valid mobile number, e.g. 0305 2730962")
  .transform((value) => value.replace(/^(?:\+92|92)/, "0"));

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "Name is too long")
    .regex(/^\p{L}[\p{L}\s.'-]*$/u, "Name can only contain letters and spaces"),
  phone: phoneSchema,
  email: z.string().trim().toLowerCase().email("Please enter a valid email address").max(120, "Email is too long"),
  course: z.string().trim().min(1, "Please select a class or course"),
  message: z.string().trim().max(600, "Message is too long"),
});

export type ContactForm = z.input<typeof contactSchema>;
