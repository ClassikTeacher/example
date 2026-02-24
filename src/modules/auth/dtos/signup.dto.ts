import { Role } from 'prisma/postgresql/types';
import { z } from 'zod';

export const SignUpDto = z.object({
  email: z.string().email(),
  password: z.string().min(6).max(32),
  role: z.nativeEnum(Role),
});

export type SignUpDto = z.infer<typeof SignUpDto>;
