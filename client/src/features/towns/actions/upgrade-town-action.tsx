import { LuArrowBigUp } from 'react-icons/lu';
import { Town } from '../types';
import UpgradeTownForm from '../forms/upgrade-town-form';

export const upgradeTownFactory = (town: Town, isAll: boolean) => ({
  button: true,
  green: true,
  disabled:
    town.level === Number(process.env.NEXT_PUBLIC_MAX_TOWN_LEVEL) ||
    town.residents <
      Number(
        process.env.NEXT_PUBLIC_MIN_TOWN_USERS!.split(',')[town.level - 1],
      ),
  userId: isAll ? 0 : town.user.id,
  action: 'upgrade',
  dialog: 'town',
  icon: <LuArrowBigUp />,
  body: <UpgradeTownForm town={town} isAll={isAll} />,
});

export const upgradeMyTownAction = (town: Town) =>
  upgradeTownFactory(town, false);

export const upgradeUserTownAction = (town: Town) =>
  upgradeTownFactory(town, true);
