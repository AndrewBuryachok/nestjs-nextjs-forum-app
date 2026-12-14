import { LuX } from 'react-icons/lu';
import { User } from '../../users/types';
import RejectApplicationForm from '../forms/reject-application-form';

export const rejectApplicationAction = (user: User) => ({
  button: true,
  red: true,
  action: 'reject',
  dialog: 'application',
  icon: <LuX />,
  body: <RejectApplicationForm user={user} />,
});
