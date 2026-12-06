import useSWR from 'swr';
import { BaseUser } from '../users/types';
import { fetcher } from '@/lib/fetcher';

export const useSelectCardUsers = (cardId: number) =>
  useSWR<BaseUser[]>(`/api/cards/${cardId}/users`, fetcher);

export const useSelectNotCardUsers = (cardId: number) =>
  useSWR<BaseUser[]>(`/api/cards/${cardId}/not-users`, fetcher);
