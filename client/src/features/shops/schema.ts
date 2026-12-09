import { z } from 'zod';
import { createPlaceSchema } from '../places/schema';

export const createShopSchema = createPlaceSchema.extend({
  cardId: z.number().int().min(1),
});

export type CreateShopType = z.infer<typeof createShopSchema>;

export const createShopWithUserSchema = createShopSchema.extend({
  userId: z.number().int().min(1),
});

export type CreateShopWithUserType = z.infer<typeof createShopWithUserSchema>;

export const editShopSchema = createPlaceSchema.extend({
  shopId: z.number().int().min(1),
});

export type EditShopType = z.infer<typeof editShopSchema>;

export const deleteShopSchema = z.object({
  shopId: z.number().int().min(1),
});

export type DeleteShopType = z.infer<typeof deleteShopSchema>;
