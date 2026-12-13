import { LuX } from 'react-icons/lu';
import { Order } from '../types';
import CancelOrderForm from '../forms/cancel-order-form';

export const cancelOrderFactory = (order: Order, isAll: boolean) => ({
  button: true,
  red: true,
  disabled: !order.isTo && !isAll,
  action: 'cancel',
  dialog: 'order',
  icon: <LuX />,
  body: <CancelOrderForm order={order} isAll={isAll} />,
});

export const cancelMyOrderAction = (order: Order) =>
  cancelOrderFactory(order, false);

export const cancelUserOrderAction = (order: Order) =>
  cancelOrderFactory(order, true);
