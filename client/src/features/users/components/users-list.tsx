import { HStack, Skeleton } from '@chakra-ui/react';
import { BaseUser } from '../types';
import UserAvatarWithNick from './user-avatar-with-nick';

type Props = {
  users?: BaseUser[];
  isLoading: boolean;
};

export default function UsersList(props: Props) {
  return (
    <>
      {props.isLoading &&
        Array.from({ length: 5 }).map((_, i) => (
          <HStack key={i}>
            <Skeleton h='8' w='8' />
            <Skeleton h='4' w='16' />
          </HStack>
        ))}
      {props.users?.map((user) => (
        <UserAvatarWithNick key={user.id} user={user} />
      ))}
    </>
  );
}
