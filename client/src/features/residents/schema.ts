import { z } from 'zod';

export const kickResidentSchema = z.object({
  userId: z.number().int().min(1),
});

export type KickResidentType = z.infer<typeof kickResidentSchema>;
