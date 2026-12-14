import { User } from '@/features/users/types';
import { viewUserAction } from '@/features/users/actions/view-user-action';
import CustomActions from '@/components/custom-actions';

type Props = {
  user: User;
};

export default function ReceivedApplicationsActions(props: Props) {
  return (
    <CustomActions
      actions={[viewUserAction].map((action) => action(props.user))}
    />
  );
}
