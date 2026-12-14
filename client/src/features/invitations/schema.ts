import { z } from 'zod';

export const createOrDeleteInvitationSchema = z.object({
  userId: z.number().int().min(1),
});

export type CreateOrDeleteInvitationType = z.infer<
  typeof createOrDeleteInvitationSchema
>;
