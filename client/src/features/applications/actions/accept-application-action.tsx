import { LuCheck } from 'react-icons/lu';
import { User } from '../../users/types';
import AcceptApplicationForm from '../forms/accept-application-form';

export const acceptApplicationAction = (user: User) => ({
  button: true,
  green: true,
  action: 'accept',
  dialog: 'application',
  icon: <LuCheck />,
  body: <AcceptApplicationForm user={user} />,
});
