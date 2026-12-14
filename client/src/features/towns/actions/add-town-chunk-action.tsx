import { LuGrid2X2Check } from 'react-icons/lu';
import { Town } from '../types';
import AddTownChunkForm from '../forms/add-town-chunk-form';

export const addTownChunkFactory = (town: Town, isAll: boolean) => ({
  userId: isAll ? 0 : town.user.id,
  action: 'add',
  dialog: 'chunk',
  icon: <LuGrid2X2Check />,
  body: <AddTownChunkForm town={town} isAll={isAll} />,
});

export const addMyTownChunkAction = (town: Town) =>
  addTownChunkFactory(town, false);

export const addUserTownChunkAction = (town: Town) =>
  addTownChunkFactory(town, true);
