import {
  LuArrowDownLeft,
  LuArrowLeftRight,
  LuArrowUpRight,
} from 'react-icons/lu';
import SquareIcon from '@/components/square-icon';
import { TransactionType } from '@/constants/transaction-types';

type Props = {
  type: TransactionType;
};

export default function TransactionIcon(props: Props) {
  const icon = {
    deposit: <LuArrowDownLeft />,
    withdraw: <LuArrowUpRight />,
    transfer: <LuArrowLeftRight />,
  }[props.type];

  return <SquareIcon>{icon}</SquareIcon>;
}
