import { LuCheck } from 'react-icons/lu';
import { Order } from '../types';
import TakeOrderForm from '../forms/take-order-form';

export const takeOrderFactory = (order: Order, isAll: boolean) => ({
  button: true,
  green: true,
  action: 'take',
  dialog: 'order',
  icon: <LuCheck />,
  body: <TakeOrderForm order={order} isAll={isAll} />,
});

export const takeMyOrderAction = (order: Order) =>
  takeOrderFactory(order, false);

export const takeUserOrderAction = (order: Order) =>
  takeOrderFactory(order, true);
