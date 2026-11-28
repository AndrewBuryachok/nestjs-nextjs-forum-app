import { LuBadgeMinus } from 'react-icons/lu';
import { User } from '../types';
import RemoveUserRoleForm from '../forms/remove-user-role-form';

export const removeUserRoleAction = (user: User) => ({
  disabled: !user.roles.length,
  action: 'remove',
  dialog: 'role',
  icon: <LuBadgeMinus />,
  body: <RemoveUserRoleForm user={user} />,
});
