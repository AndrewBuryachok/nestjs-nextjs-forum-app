import { BaseUser } from '../types';
import UserAvatarWithNickAndText from './user-avatar-with-nick-and-text';
import MomentText from '@/components/moment-text';

type Props = {
  user: BaseUser & { createdAt: string };
};

export default function UserAvatarWithNickAndDate(props: Props) {
  return (
    <UserAvatarWithNickAndText
      user={props.user}
      text={<MomentText date={props.user.createdAt} />}
    />
  );
}
