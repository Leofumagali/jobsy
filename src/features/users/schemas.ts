import { z } from 'zod';

export const RoleEnum = z.enum(['user', 'admin']);

export const UserSchema = z.object({
  uid: z.string(),
  email: z.string().trim().toLowerCase().pipe(z.email()),
  displayName: z.string().min(1).max(80),
  role: RoleEnum.default('user'),
  createdAt: z.number().int().positive(),
});

export const UserCreateSchema = z.object({
  displayName: z.string().min(1).max(25),
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(6).max(20),
});

export const MeSchema = UserSchema.nullable();

export type Me = z.infer<typeof MeSchema>;
export type Role = z.infer<typeof RoleEnum>;
export type User = z.infer<typeof UserSchema>;
export type CreateUser = z.infer<typeof UserCreateSchema>;
