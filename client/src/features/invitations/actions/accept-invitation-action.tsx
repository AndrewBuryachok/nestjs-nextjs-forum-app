import { LuCheck } from 'react-icons/lu';
import { Town } from '../../towns/types';
import AcceptInvitationForm from '../forms/accept-invitation-form';

export const acceptInvitationAction = (town: Town) => ({
  button: true,
  green: true,
  action: 'accept',
  dialog: 'invitation',
  icon: <LuCheck />,
  body: <AcceptInvitationForm town={town} />,
});
