import { Role } from '@/constants/roles';

export interface BaseUser {
  id: number;
  nick: string;
  avatar: string;
}

export interface User extends BaseUser {
  roles: Role[];
  createdAt: string;
}
