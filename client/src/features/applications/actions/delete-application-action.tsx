import { LuTrash2 } from 'react-icons/lu';
import { Town } from '../../towns/types';
import DeleteApplicationForm from '../forms/delete-application-form';

export const deleteApplicationAction = (town: Town) => ({
  button: true,
  red: true,
  action: 'delete',
  dialog: 'application',
  icon: <LuTrash2 />,
  body: <DeleteApplicationForm town={town} />,
});
