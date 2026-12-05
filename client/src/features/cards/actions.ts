'use server';

import {
  createCardSchema,
  createCardWithUserSchema,
  editCardSchema,
} from './schema';
import { actionClient } from '@/lib/safe-action';
import { send } from '@/lib/api';

export const createMyCardAction = actionClient
  .inputSchema(createCardSchema)
  .action(({ parsedInput: body }) => {
    return send('POST', '/cards', body);
  });

export const createUserCardAction = actionClient
  .inputSchema(createCardWithUserSchema)
  .action(({ parsedInput: body }) => {
    return send('POST', '/cards/all', body);
  });

export const editMyCardAction = actionClient
  .inputSchema(editCardSchema)
  .action(({ parsedInput: { cardId, ...body } }) => {
    return send('PATCH', `/cards/${cardId}`, body);
  });

export const editUserCardAction = actionClient
  .inputSchema(editCardSchema)
  .action(({ parsedInput: { cardId, ...body } }) => {
    return send('PATCH', `/cards/all/${cardId}`, body);
  });
