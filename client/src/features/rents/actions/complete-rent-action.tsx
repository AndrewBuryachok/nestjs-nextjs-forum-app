import { LuX } from 'react-icons/lu';
import { Rent } from '../types';
import CompleteRentForm from '../forms/complete-rent-form';

export const completeRentFactory = (rent: Rent, isAll: boolean) => ({
  button: true,
  red: true,
  disabled: (!rent.isFrom && !isAll) || new Date(rent.completedAt) < new Date(),
  action: 'complete',
  dialog: 'rent',
  icon: <LuX />,
  body: <CompleteRentForm rent={rent} isAll={isAll} />,
});

export const completeMyRentAction = (rent: Rent) =>
  completeRentFactory(rent, false);

export const completeUserRentAction = (rent: Rent) =>
  completeRentFactory(rent, true);
