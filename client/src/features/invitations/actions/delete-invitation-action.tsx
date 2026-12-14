import { LuTrash2 } from 'react-icons/lu';
import { User } from '../../users/types';
import DeleteInvitationForm from '../forms/delete-invitation-form';

export const deleteInvitationAction = (user: User) => ({
  button: true,
  red: true,
  action: 'delete',
  dialog: 'invitation',
  icon: <LuTrash2 />,
  body: <DeleteInvitationForm user={user} />,
});
