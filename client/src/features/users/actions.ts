'use server';

import { changeUserPasswordSchema, editUserProfileSchema } from './schema';
import { actionClient } from '@/lib/safe-action';
import { send } from '@/lib/api';

export const editUserProfileAction = actionClient
  .inputSchema(editUserProfileSchema)
  .action(({ parsedInput: { userId, ...body } }) => {
    return send('PATCH', `/users/${userId}/profile`, body);
  });

export const changeUserPasswordAction = actionClient
  .inputSchema(changeUserPasswordSchema)
  .action(({ parsedInput: { userId, ...body } }) => {
    return send('PATCH', `/users/${userId}/password`, body);
  });
