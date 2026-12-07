import { BaseUser } from '../users/types';

export interface BaseCard {
  id: number;
  name: string;
}

export interface BaseCardWithUser extends BaseCard {
  user: BaseUser;
}

export interface BaseCardWithUserAndBalance extends BaseCardWithUser {
  balance: number;
}

export interface Card extends BaseCardWithUserAndBalance {
  createdAt: string;
  users: number;
}
