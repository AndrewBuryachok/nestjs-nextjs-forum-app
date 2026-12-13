import { LuPencil } from 'react-icons/lu';
import { Town } from '../types';
import EditTownForm from '../forms/edit-town-form';

export const editTownFactory = (town: Town, isAll: boolean) => ({
  userId: isAll ? 0 : town.user.id,
  action: 'edit',
  dialog: 'town',
  icon: <LuPencil />,
  body: <EditTownForm town={town} isAll={isAll} />,
});

export const editMyTownAction = (town: Town) => editTownFactory(town, false);

export const editUserTownAction = (town: Town) => editTownFactory(town, true);
