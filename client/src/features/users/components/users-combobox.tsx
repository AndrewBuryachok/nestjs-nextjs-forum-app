import { BaseUser } from '../types';
import NumberCombobox from '@/components/number-combobox';
import UserAvatar from './user-avatar';
import UserAvatarWithNick from './user-avatar-with-nick';

type Props = {
  data?: BaseUser[];
  loading?: boolean;
  placeholder: string;
  value: number;
  setValue: (value: number) => void;
};

export default function UsersCombobox(props: Props) {
  return (
    <NumberCombobox
      data={props.data}
      loading={props.loading}
      empty='users'
      placeholder={props.placeholder}
      start={(user) => <UserAvatar user={user} />}
      value={props.value}
      setValue={props.setValue}
      itemToLabel={(user) => user.nick}
      itemToValue={(user) => user.id}
      render={(user) => <UserAvatarWithNick user={user} />}
    />
  );
}
