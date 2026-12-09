import { LuCheck } from 'react-icons/lu';
import { Rent } from '../types';
import ContinueRentForm from '../forms/continue-rent-form';

export const continueRentFactory = (rent: Rent, isAll: boolean) => ({
  button: true,
  green: true,
  disabled: (!rent.isFrom && !isAll) || new Date(rent.completedAt) < new Date(),
  action: 'continue',
  dialog: 'rent',
  icon: <LuCheck />,
  body: <ContinueRentForm rent={rent} isAll={isAll} />,
});

export const continueMyRentAction = (rent: Rent) =>
  continueRentFactory(rent, false);

export const continueUserRentAction = (rent: Rent) =>
  continueRentFactory(rent, true);
