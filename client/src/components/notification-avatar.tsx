'use client';

import { Skeleton } from '@chakra-ui/react';
import { LuBell, LuUser } from 'react-icons/lu';
import { useSelectOneUser } from '@/features/users/hooks';
import SquareIcon from './square-icon';
import UserAvatar from '@/features/users/components/user-avatar';

type Props = {
  userId: number;
  withoutCircle?: boolean;
};

export default function NotificationAvatar(props: Props) {
  const { data: user, isLoading } = useSelectOneUser(props.userId);

  if (!props.userId) {
    return (
      <SquareIcon>
        <LuBell />
      </SquareIcon>
    );
  }

  if (isLoading) {
    return <Skeleton h='8' w='8' />;
  }

  if (!user) {
    return (
      <SquareIcon>
        <LuUser />
      </SquareIcon>
    );
  }

  return <UserAvatar withoutCircle={props.withoutCircle} user={user} />;
}
