import { z } from 'zod';

const name = z
  .string()
  .trim()
  .min(2, 'Enter your full name.')
  .max(80, 'Please keep your name under 80 characters.')
  .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ' .-]+$/, 'Use letters, spaces, hyphens and apostrophes only.');

const email = z
  .string()
  .trim()
  .min(1, 'Enter your email address.')
  .email('Enter a valid email address, such as name@example.com.')
  .max(120, 'Email addresses must be under 120 characters.');

const phone = z
  .string()
  .trim()
  .min(7, 'Enter a contact number.')
  .max(24, 'Please keep the number under 24 characters.')
  .regex(/^[+()\d\s.-]+$/, 'Use digits, spaces, brackets, dots or a leading +.')
  .refine((value) => value.replace(/\D/g, '').length >= 7, 'Enter at least 7 digits.');

const password = z
  .string()
  .min(8, 'Use at least 8 characters.')
  .max(72, 'Please keep the password under 72 characters.')
  .regex(/[A-Za-z]/, 'Include at least one letter.')
  .regex(/\d/, 'Include at least one number.');

export const appointmentPatientSchema = z.object({
  patientName: name,
  email,
  phone,
  dateOfBirth: z
    .string()
    .optional()
    .refine(
      (value) => {
        if (!value) return true;
        const date = new Date(`${value}T00:00:00`);
        return !Number.isNaN(date.getTime()) && date.getTime() <= Date.now();
      },
      'Date of birth cannot be in the future.',
    ),
  type: z.enum(['In-person consultation', 'Follow-up consultation', 'Second opinion']),
  reason: z
    .string()
    .trim()
    .max(300, 'Please keep the reason under 300 characters.')
    .optional(),
  consent: z
    .boolean()
    .refine((value) => value, 'Please confirm that you understand this is a demo booking.'),
});

export type AppointmentPatientValues = z.infer<typeof appointmentPatientSchema>;

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Enter your password.'),
  remember: z.boolean().optional(),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    fullName: name,
    email,
    phone,
    password,
    confirmPassword: z.string().min(1, 'Confirm your password.'),
    terms: z.boolean().refine((value) => value, 'Please accept the demonstration terms.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });

export type RegisterValues = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({ email });

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export const profileSchema = z.object({
  fullName: name,
  email,
  phone,
});

export type ProfileValues = z.infer<typeof profileSchema>;

export const contactSchema = z.object({
  name,
  email,
  phone: phone.optional().or(z.literal('')),
  topic: z.enum(['General enquiry', 'Appointments', 'Patient feedback', 'Billing', 'Media', 'Careers']),
  message: z
    .string()
    .trim()
    .min(20, 'Please add a little more detail (at least 20 characters).')
    .max(1200, 'Please keep your message under 1,200 characters.'),
  consent: z
    .boolean()
    .refine((value) => value, 'Please confirm that you understand this is a demonstration form.'),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email,
  consent: z.boolean().refine((value) => value, 'Please confirm you understand this is a demo.'),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const careerSchema = z.object({
  name,
  email,
  phone,
  role: z.string().min(1, 'Choose a role of interest.'),
  message: z
    .string()
    .trim()
    .max(1000, 'Please keep your note under 1,000 characters.')
    .optional(),
  consent: z
    .boolean()
    .refine((value) => value, 'Please confirm that you understand this is a demonstration.'),
});

export type CareerValues = z.infer<typeof careerSchema>;
