import { BaseUser } from '../types';
import UserAvatarWithNickAndText from './user-avatar-with-nick-and-text';
import OnlineText from './online-text';

type Props = {
  user: BaseUser & { onlineAt: string };
};

export default function UserAvatarWithNickAndDate(props: Props) {
  return (
    <UserAvatarWithNickAndText
      user={props.user}
      text={<OnlineText id={props.user.id} date={props.user.onlineAt} />}
    />
  );
}
