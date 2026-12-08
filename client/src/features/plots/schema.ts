import { z } from 'zod';
import { createPlaceSchema } from '../places/schema';

export const createPlotSchema = createPlaceSchema.extend({
  cardId: z.number().int().min(1),
  price: z.number().int().min(1),
});

export type CreatePlotType = z.infer<typeof createPlotSchema>;

export const createPlotWithUserSchema = createPlotSchema.extend({
  userId: z.number().int().min(1),
});

export type CreatePlotWithUserType = z.infer<typeof createPlotWithUserSchema>;
