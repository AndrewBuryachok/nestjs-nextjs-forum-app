import { LuCheck } from 'react-icons/lu';
import { Order } from '../types';
import ExecuteOrderForm from '../forms/execute-order-form';

export const executeOrderFactory = (order: Order, isAll: boolean) => ({
  button: true,
  green: true,
  disabled: !order.isTo && !isAll,
  action: 'execute',
  dialog: 'order',
  icon: <LuCheck />,
  body: <ExecuteOrderForm order={order} isAll={isAll} />,
});

export const executeMyOrderAction = (order: Order) =>
  executeOrderFactory(order, false);

export const executeUserOrderAction = (order: Order) =>
  executeOrderFactory(order, true);
