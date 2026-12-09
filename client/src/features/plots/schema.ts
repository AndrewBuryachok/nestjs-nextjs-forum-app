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

export const reservePlotSchema = z.object({
  plotId: z.number().int().min(1),
  cardId: z.number().int().min(1),
});

export type ReservePlotType = z.infer<typeof reservePlotSchema>;

export const reservePlotWithUserSchema = reservePlotSchema.extend({
  userId: z.number().int().min(1),
});

export type ReservePlotWithUserType = z.infer<typeof reservePlotWithUserSchema>;

export const editPlotSchema = createPlaceSchema.extend({
  plotId: z.number().int().min(1),
  price: z.number().int().min(1),
});

export type EditPlotType = z.infer<typeof editPlotSchema>;

export const deletePlotSchema = z.object({
  plotId: z.number().int().min(1),
});

export type DeletePlotType = z.infer<typeof deletePlotSchema>;
