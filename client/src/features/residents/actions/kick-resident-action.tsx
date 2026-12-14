import { LuTrash2 } from 'react-icons/lu';
import { User } from '../../users/types';
import KickResidentForm from '../forms/kick-resident-form';

export const kickResidentAction = (user: User) => ({
  button: true,
  red: true,
  disabled: user.id === user.town!.user.id,
  userId: user.town!.user.id,
  action: 'kick',
  dialog: 'resident',
  icon: <LuTrash2 />,
  body: <KickResidentForm user={user} />,
});
