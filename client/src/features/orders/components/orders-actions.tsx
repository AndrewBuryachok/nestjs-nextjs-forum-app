import { PAGE_TABS_MAP } from '@/config/navigation';
import { Order } from '../types';
import { viewOrderAction } from '../actions/view-order-action';
import CustomActions from '@/components/custom-actions';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.orders;
  order: Order;
};

export default function OrdersActions(props: Props) {
  const actions = {
    main: [],
    my: [],
    all: [],
  }[props.tab];

  return (
    <CustomActions
      actions={[viewOrderAction, ...actions].map((action) =>
        action(props.order),
      )}
    />
  );
}
