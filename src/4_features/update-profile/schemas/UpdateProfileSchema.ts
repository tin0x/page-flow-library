import { z } from 'zod';

export const UpdateProfileSchema = z.object({
  fullName: z
    .string({ message: 'Full name must be a string' })
    .trim()
    .min(4, 'Full name must be at least 4 characters')
    .max(32, 'Full name must be at most 32 characters')
    .regex(/^[a-z\s]+$/i, 'Only Latin letters are allowed')
    .or(z.literal(''))
    .optional(),
  email: z.string().email('Enter a valid email address').or(z.literal('')).optional(),
  avatar: z.string({ message: 'Avatar must be a valid URL or path' }).optional(),
});

export type UpdateProfileForm = z.infer<typeof UpdateProfileSchema>;
