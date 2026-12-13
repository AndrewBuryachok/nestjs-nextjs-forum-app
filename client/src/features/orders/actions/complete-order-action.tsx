import { LuCheck } from 'react-icons/lu';
import { Order } from '../types';
import CompleteOrderForm from '../forms/complete-order-form';

export const completeOrderFactory = (order: Order, isAll: boolean) => ({
  button: true,
  green: true,
  disabled: !order.isFrom && !isAll,
  action: 'complete',
  dialog: 'order',
  icon: <LuCheck />,
  body: <CompleteOrderForm order={order} isAll={isAll} />,
});

export const completeMyOrderAction = (order: Order) =>
  completeOrderFactory(order, false);

export const completeUserOrderAction = (order: Order) =>
  completeOrderFactory(order, true);
