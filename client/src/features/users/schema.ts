import { z } from 'zod';

export const editMyProfileSchema = z.object({
  nick: z.string().min(3).max(16).regex(/^\w+$/),
  avatar: z.string().min(3).max(16).regex(/^\w+$/).or(z.literal('')),
});

export type EditMyProfileType = z.infer<typeof editMyProfileSchema>;

export const editUserProfileSchema = editMyProfileSchema.extend({
  userId: z.number().int().min(1),
});

export type EditUserProfileType = z.infer<typeof editUserProfileSchema>;

export const changeMyPasswordSchema = z.object({
  oldPassword: z.string().min(8).max(32),
  newPassword: z.string().min(8).max(32),
});

export type ChangeMyPasswordType = z.infer<typeof changeMyPasswordSchema>;

export const changeUserPasswordSchema = z.object({
  userId: z.number().int().min(1),
  password: z.string().min(8).max(32),
});

export type ChangeUserPasswordType = z.infer<typeof changeUserPasswordSchema>;
