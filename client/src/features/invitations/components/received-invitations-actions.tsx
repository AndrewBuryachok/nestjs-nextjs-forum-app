import { Town } from '@/features/towns/types';
import { viewTownAction } from '@/features/towns/actions/view-town-action';
import CustomActions from '@/components/custom-actions';

type Props = {
  town: Town;
};

export default function ReceivedInvitationsActions(props: Props) {
  return (
    <CustomActions
      actions={[viewTownAction].map((action) => action(props.town))}
    />
  );
}
