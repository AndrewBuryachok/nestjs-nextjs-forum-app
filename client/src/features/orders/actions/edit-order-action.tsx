import { LuPencil } from 'react-icons/lu';
import { Order } from '../types';
import EditOrderForm from '../forms/edit-order-form';

export const editOrderFactory = (order: Order, isAll: boolean) => ({
  disabled: !order.isFrom && !isAll,
  action: 'edit',
  dialog: 'order',
  icon: <LuPencil />,
  body: <EditOrderForm order={order} isAll={isAll} />,
});

export const editMyOrderAction = (order: Order) =>
  editOrderFactory(order, false);

export const editUserOrderAction = (order: Order) =>
  editOrderFactory(order, true);
