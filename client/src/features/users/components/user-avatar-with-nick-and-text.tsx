import { HStack } from '@chakra-ui/react';
import { BaseUser } from '../types';
import UserAvatar from './user-avatar';
import CustomText from '@/components/custom-text';

type Props = {
  user: BaseUser;
  text: React.ReactNode;
};

export default function UserAvatarWithNickAndText(props: Props) {
  return (
    <HStack>
      <UserAvatar user={props.user} />
      <div>
        <CustomText bold text={props.user.nick} />
        <CustomText muted text={props.text} />
      </div>
    </HStack>
  );
}
