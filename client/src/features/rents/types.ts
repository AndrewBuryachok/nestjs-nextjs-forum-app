import { BasePlotWithUserAndCardAndPrice } from '../plots/types';
import { BaseUser } from '../users/types';
import { BaseCard } from '../cards/types';

export interface Rent {
  id: number;
  plot: BasePlotWithUserAndCardAndPrice;
  user: BaseUser;
  card: BaseCard;
  createdAt: string;
  completedAt: string;
  isFrom?: boolean;
  isTo?: boolean;
}
