import { z } from 'zod';
import { createPlaceSchema, createPlaceWithUserSchema } from '../places/schema';

export const createTownSchema = createPlaceSchema;

export type CreateTownType = z.infer<typeof createTownSchema>;

export const createTownWithUserSchema = createPlaceWithUserSchema;

export type CreateTownWithUserType = z.infer<typeof createTownWithUserSchema>;
