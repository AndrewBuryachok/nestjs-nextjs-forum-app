import { LuPencil } from 'react-icons/lu';
import { Card } from '../types';
import EditCardForm from '../forms/edit-card-form';

export const editCardFactory = (card: Card, isAll: boolean) => ({
  userId: isAll ? 0 : card.user.id,
  action: 'edit',
  dialog: 'card',
  icon: <LuPencil />,
  body: <EditCardForm card={card} isAll={isAll} />,
});

export const editMyCardAction = (card: Card) => editCardFactory(card, false);

export const editUserCardAction = (card: Card) => editCardFactory(card, true);
