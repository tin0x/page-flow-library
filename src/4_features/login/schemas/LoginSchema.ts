import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.email({ message: 'Invalid email address' }),
  password: z.string({ message: 'Password is required' }).min(8, 'Password must be at least 8 characters long'),
});

export type LoginForm = z.infer<typeof LoginSchema>;
