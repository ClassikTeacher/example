import { Employees } from '@generated/postgresql';
import { Role } from 'prisma/postgresql/types';
import { z } from 'zod';

export const createEmployeeSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  role: z.nativeEnum(Role),
});
export enum PatchParamsEmployee {
  email = 'email',
  password = 'password',
  role = 'role',
}
export enum ParamsEmployee {
  email = 'email',
  id = 'id',
}

export type PutEmployee = {
  email: string;
  role: Role;
};

export const patchEmployeeSchema = z.object({
  field: z.nativeEnum(PatchParamsEmployee),
  value: z.string().min(1),
});

export const putEmployeeSchema = z.object({
  email: z.string().email(),
  password: z.string(),
  role: z.nativeEnum(Role),
});

export type CreateEmployeeDto = z.infer<typeof createEmployeeSchema>;
export type PatchEmployeeDto = z.infer<typeof patchEmployeeSchema>;
export type PutEmployeeDto = z.infer<typeof putEmployeeSchema>;

export type SafeEmployee = Omit<Employees, 'password'>;
