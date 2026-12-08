import { BasePlotWithUserAndCardAndPrice } from '../plots/types';
import { BaseUser } from '../users/types';
import { BaseCard } from '../cards/types';

export interface BaseRentWithUserAndCard {
  id: number;
  user: BaseUser;
  card: BaseCard;
  createdAt: string;
  completedAt: string;
}

export interface Rent extends BaseRentWithUserAndCard {
  plot: BasePlotWithUserAndCardAndPrice;
  isFrom?: boolean;
  isTo?: boolean;
}
