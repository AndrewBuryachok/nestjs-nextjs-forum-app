import { LuTrash2 } from 'react-icons/lu';
import { Order } from '../types';
import DeleteOrderForm from '../forms/delete-order-form';

export const deleteOrderFactory = (order: Order, isAll: boolean) => ({
  danger: true,
  disabled: !order.isFrom && !isAll,
  action: 'delete',
  dialog: 'order',
  icon: <LuTrash2 />,
  body: <DeleteOrderForm order={order} isAll={isAll} />,
});

export const deleteMyOrderAction = (order: Order) =>
  deleteOrderFactory(order, false);

export const deleteUserOrderAction = (order: Order) =>
  deleteOrderFactory(order, true);
