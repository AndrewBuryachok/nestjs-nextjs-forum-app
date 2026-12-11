import { z } from 'zod';
import { createPlaceSchema, createPlaceWithUserSchema } from '../places/schema';

export const createLockerSchema = createPlaceSchema;

export type CreateLockerType = z.infer<typeof createLockerSchema>;

export const createLockerWithUserSchema = createPlaceWithUserSchema;

export type CreateLockerWithUserType = z.infer<
  typeof createLockerWithUserSchema
>;
