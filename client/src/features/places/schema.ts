import { z } from 'zod';
import {
  PLACE_X_MAX,
  PLACE_X_MIN,
  PLACE_Y_MAX,
  PLACE_Y_MIN,
} from '@/constants/place';

export const createPlaceSchema = z.object({
  name: z.string().min(1).max(16),
  x: z.number().int().min(PLACE_X_MIN).max(PLACE_X_MAX),
  y: z.number().int().min(PLACE_Y_MIN).max(PLACE_Y_MAX),
});

export type CreatePlaceType = z.infer<typeof createPlaceSchema>;

export const createPlaceWithUserSchema = createPlaceSchema.extend({
  userId: z.number().int().min(1),
});

export type CreatePlaceWithUserType = z.infer<typeof createPlaceWithUserSchema>;
