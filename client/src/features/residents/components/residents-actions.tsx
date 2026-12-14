import { PAGE_TABS_MAP } from '@/config/navigation';
import { User } from '../../users/types';
import { viewUserAction } from '@/features/users/actions/view-user-action';
import { kickResidentAction } from '../actions/kick-resident-action';
import CustomActions from '@/components/custom-actions';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.residents;
  user: User;
};

export default function ResidentsActions(props: Props) {
  const actions = {
    my: [kickResidentAction],
  }[props.tab];

  return (
    <CustomActions
      actions={[viewUserAction, ...actions].map((action) => action(props.user))}
    />
  );
}
