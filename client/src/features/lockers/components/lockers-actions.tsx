import { PAGE_TABS_MAP } from '@/config/navigation';
import { Locker } from '../types';
import { viewLockerAction } from '../actions/view-locker-action';
import CustomActions from '@/components/custom-actions';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.lockers;
  locker: Locker;
};

export default function LockersActions(props: Props) {
  const actions = {
    main: [],
    my: [],
    all: [],
  }[props.tab];

  return (
    <CustomActions
      actions={[viewLockerAction, ...actions].map((action) =>
        action(props.locker),
      )}
    />
  );
}
