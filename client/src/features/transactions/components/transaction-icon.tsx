import {
  LuArrowDownLeft,
  LuArrowLeftRight,
  LuArrowUpRight,
  LuCalendarDays,
  LuLandPlot,
} from 'react-icons/lu';
import ItemImage from '@/components/item-image';
import SquareIcon from '@/components/square-icon';
import { TransactionType } from '@/constants/transaction-types';
import { Item } from '@/constants/items';

type Props = {
  type: TransactionType;
  item?: Item;
};

export default function TransactionIcon(props: Props) {
  const icon = {
    deposit: <LuArrowDownLeft />,
    withdraw: <LuArrowUpRight />,
    transfer: <LuArrowLeftRight />,
    reserve_plot: <LuLandPlot />,
    continue_rent: <LuCalendarDays />,
    create_order: undefined,
    edit_order: undefined,
    delete_order: undefined,
    execute_order: undefined,
    complete_order: undefined,
  }[props.type];

  return props.item ? (
    <ItemImage item={props.item} />
  ) : (
    <SquareIcon>{icon}</SquareIcon>
  );
}
