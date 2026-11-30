'use client';

import { useTranslations } from 'next-intl';
import { Skeleton } from '@chakra-ui/react';
import { useSelectOneUser } from '@/features/users/hooks';

type Props = {
  userId: number;
};

export default function NotificationNick(props: Props) {
  const t = useTranslations();

  const { data: user, isLoading } = useSelectOneUser(props.userId);

  if (!props.userId) {
    return t('common.system');
  }

  if (isLoading) {
    return <Skeleton h='4' w='16' />;
  }

  if (!user) {
    return t('common.someone');
  }

  return user.nick;
}
