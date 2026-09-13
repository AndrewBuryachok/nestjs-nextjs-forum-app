import { Role } from '@/constants/roles';

export interface User {
  id: number;
  nick: string;
  avatar: string;
  roles: Role[];
  createdAt: string;
}
