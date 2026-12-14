'use server';

import { kickResidentSchema } from './schema';
import { actionClient } from '@/lib/safe-action';
import { send } from '@/lib/api';

export const kickResidentAction = actionClient
  .inputSchema(kickResidentSchema)
  .action(({ parsedInput: { userId } }) => {
    return send('DELETE', `/residents/${userId}`);
  });

export const leaveTownAction = actionClient.action(() => {
  return send('DELETE', '/residents/me');
});
