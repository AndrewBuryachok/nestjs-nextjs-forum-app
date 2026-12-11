import { z } from 'zod';
import { createPlaceSchema, createPlaceWithUserSchema } from '../places/schema';

export const createLockerSchema = createPlaceSchema;

export type CreateLockerType = z.infer<typeof createLockerSchema>;

export const createLockerWithUserSchema = createPlaceWithUserSchema;

export type CreateLockerWithUserType = z.infer<
  typeof createLockerWithUserSchema
>;

export const editLockerSchema = createPlaceSchema.extend({
  lockerId: z.number().int().min(1),
});

export type EditLockerType = z.infer<typeof editLockerSchema>;

export const deleteLockerSchema = z.object({
  lockerId: z.number().int().min(1),
});

export type DeleteLockerType = z.infer<typeof deleteLockerSchema>;
