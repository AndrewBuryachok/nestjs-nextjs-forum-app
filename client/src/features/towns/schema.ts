import { z } from 'zod';
import { createPlaceSchema, createPlaceWithUserSchema } from '../places/schema';

export const createTownSchema = createPlaceSchema;

export type CreateTownType = z.infer<typeof createTownSchema>;

export const createTownWithUserSchema = createPlaceWithUserSchema;

export type CreateTownWithUserType = z.infer<typeof createTownWithUserSchema>;

export const editTownSchema = createPlaceSchema.extend({
  townId: z.number().int().min(1),
});

export type EditTownType = z.infer<typeof editTownSchema>;

export const deleteTownSchema = z.object({
  townId: z.number().int().min(1),
});

export type DeleteTownType = z.infer<typeof deleteTownSchema>;
