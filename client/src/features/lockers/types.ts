import { Place } from '../places/types';
import { BaseUser } from '../users/types';

export interface Locker extends Place {
  user: BaseUser;
}
