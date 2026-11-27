import { z } from 'zod';

export const editUserProfileSchema = z.object({
  userId: z.number().int().min(1),
  nick: z.string().min(3).max(16).regex(/^\w+$/),
  avatar: z.string().min(3).max(16).regex(/^\w+$/).or(z.literal('')),
});

export type EditUserProfileType = z.infer<typeof editUserProfileSchema>;

export const changeUserPasswordSchema = z.object({
  userId: z.number().int().min(1),
  password: z.string().min(8).max(32),
});

export type ChangeUserPasswordType = z.infer<typeof changeUserPasswordSchema>;
