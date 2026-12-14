import { z } from 'zod';
import { createPlaceSchema, createPlaceWithUserSchema } from '../places/schema';
import {
  PLACE_X_MAX,
  PLACE_X_MIN,
  PLACE_Y_MAX,
  PLACE_Y_MIN,
} from '@/constants/place';

export const createTownSchema = createPlaceSchema;

export type CreateTownType = z.infer<typeof createTownSchema>;

export const createTownWithUserSchema = createPlaceWithUserSchema;

export type CreateTownWithUserType = z.infer<typeof createTownWithUserSchema>;

export const upgradeTownSchema = z.object({
  townId: z.number().int().min(1),
});

export type UpgradeTownType = z.infer<typeof upgradeTownSchema>;

export const editTownSchema = createPlaceSchema.extend({
  townId: z.number().int().min(1),
});

export type EditTownType = z.infer<typeof editTownSchema>;

export const deleteTownSchema = z.object({
  townId: z.number().int().min(1),
});

export type DeleteTownType = z.infer<typeof deleteTownSchema>;

export const updateTownChunkSchema = z.object({
  townId: z.number().int().min(1),
  x: z.number().int().min(PLACE_X_MIN).max(PLACE_X_MAX),
  y: z.number().int().min(PLACE_Y_MIN).max(PLACE_Y_MAX),
});

export type UpdateTownChunkType = z.infer<typeof updateTownChunkSchema>;
