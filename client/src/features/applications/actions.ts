'use server';

import { createOrDeleteApplicationSchema } from './schema';
import { actionClient } from '@/lib/safe-action';
import { send } from '@/lib/api';

export const createApplicationAction = actionClient
  .inputSchema(createOrDeleteApplicationSchema)
  .action(({ parsedInput: body }) => {
    return send('POST', '/applications', body);
  });

export const deleteApplicationAction = actionClient
  .inputSchema(createOrDeleteApplicationSchema)
  .action(({ parsedInput: { townId } }) => {
    return send('DELETE', `/applications/${townId}`);
  });
