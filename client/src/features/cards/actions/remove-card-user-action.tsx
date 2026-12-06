import { LuUserMinus } from 'react-icons/lu';
import { Card } from '../types';
import RemoveCardUserForm from '../forms/remove-card-user-form';

export const removeCardUserFactory = (card: Card, isAll: boolean) => ({
  button: true,
  red: true,
  disabled: card.users === 1,
  userId: isAll ? 0 : card.user.id,
  action: 'remove',
  dialog: 'user',
  icon: <LuUserMinus />,
  body: <RemoveCardUserForm card={card} isAll={isAll} />,
});

export const removeMyCardUserAction = (card: Card) =>
  removeCardUserFactory(card, false);

export const removeUserCardUserAction = (card: Card) =>
  removeCardUserFactory(card, true);
