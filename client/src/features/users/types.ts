import { BaseTownWithUser } from '../towns/types';
import { Role } from '@/constants/roles';

export interface BaseUser {
  id: number;
  nick: string;
  avatar: string;
}

export interface BaseUserWithRoles extends BaseUser {
  roles: Role[];
}

export interface User extends BaseUserWithRoles {
  town?: BaseTownWithUser;
  createdAt: string;
  onlineAt: string;
}
