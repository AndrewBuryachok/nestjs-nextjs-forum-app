import { Input, InputGroup } from '@chakra-ui/react';
import { BaseUser } from '@/features/users/types';
import { BaseCard } from '../types';
import UserAvatar from '@/features/users/components/user-avatar';

type Props = {
  user: BaseUser;
  card: BaseCard;
};

export default function CardInput(props: Props) {
  const value = `${props.user.nick} - ${props.card.name}`;

  return (
    <InputGroup startAddon={<UserAvatar user={props.user} />}>
      <Input readOnly value={value} />
    </InputGroup>
  );
}
