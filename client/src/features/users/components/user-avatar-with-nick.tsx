import { HStack } from '@chakra-ui/react';
import { BaseUser } from '../types';
import UserAvatar from './user-avatar';
import CustomText from '@/components/custom-text';

type Props = {
  user: BaseUser;
};

export default function UserAvatarWithNick(props: Props) {
  return (
    <HStack>
      <UserAvatar user={props.user} />
      <CustomText bold text={props.user.nick} />
    </HStack>
  );
}
