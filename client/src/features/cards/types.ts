import { BaseUser } from '../users/types';

export interface Card {
  id: number;
  user: BaseUser;
  name: string;
  balance: number;
  createdAt: string;
  users: number;
}
