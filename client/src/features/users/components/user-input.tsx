import { Input, InputGroup } from '@chakra-ui/react';
import { BaseUser } from '../types';
import UserAvatar from './user-avatar';

type Props = {
  user: BaseUser;
};

export default function UserInput(props: Props) {
  return (
    <InputGroup startAddon={<UserAvatar user={props.user} />}>
      <Input readOnly value={props.user.nick} />
    </InputGroup>
  );
}
