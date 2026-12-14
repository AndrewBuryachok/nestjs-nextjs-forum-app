import { LuX } from 'react-icons/lu';
import { Town } from '../../towns/types';
import RejectInvitationForm from '../forms/reject-invitation-form';

export const rejectInvitationAction = (town: Town) => ({
  button: true,
  red: true,
  action: 'reject',
  dialog: 'invitation',
  icon: <LuX />,
  body: <RejectInvitationForm town={town} />,
});
