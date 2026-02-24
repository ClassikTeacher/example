import { z } from 'zod';

export const SignInDto = z.object({
  email: z.string().email(),
  password: z.string().min(6).max(32),
});

export type SignInDto = z.infer<typeof SignInDto>;
