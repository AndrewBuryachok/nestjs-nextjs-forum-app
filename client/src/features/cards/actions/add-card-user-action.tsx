import { LuUserPlus } from 'react-icons/lu';
import { Card } from '../types';
import AddCardUserForm from '../forms/add-card-user-form';

export const addCardUserFactory = (card: Card, isAll: boolean) => ({
  button: true,
  green: true,
  userId: isAll ? 0 : card.user.id,
  action: 'add',
  dialog: 'user',
  icon: <LuUserPlus />,
  body: <AddCardUserForm card={card} isAll={isAll} />,
});

export const addMyCardUserAction = (card: Card) =>
  addCardUserFactory(card, false);

export const addUserCardUserAction = (card: Card) =>
  addCardUserFactory(card, true);
