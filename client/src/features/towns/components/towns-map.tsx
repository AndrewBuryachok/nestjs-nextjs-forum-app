import { TownWithChunks } from '../types';
import { select } from '@/lib/api';
import TownLineWithCircle from './town-line-with-circle';

export default async function TownsMap() {
  const towns = await select<TownWithChunks>('/towns/map');

  return towns.map((town) => <TownLineWithCircle key={town.id} town={town} />);
}
