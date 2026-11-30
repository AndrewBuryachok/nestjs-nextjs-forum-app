import { Avatar } from '@chakra-ui/react';
import { BaseUser } from '../types';
import UsersCircle from './users-circle';

type Props = {
  user: BaseUser;
  withoutCircle?: boolean;
};

export default function UserAvatar(props: Props) {
  const nick = props.user.avatar || props.user.nick;

  const src = `https://minotar.net/helm/${nick}/8.png`;

  return (
    <Avatar.Root borderRadius='sm' size='xs'>
      <Avatar.Fallback name={props.user.nick} />
      <Avatar.Image borderRadius='sm' imageRendering='pixelated' src={src} />
      {!props.withoutCircle && <UsersCircle id={props.user.id} />}
    </Avatar.Root>
  );
}
