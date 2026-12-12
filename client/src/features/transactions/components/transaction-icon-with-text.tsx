import { HStack } from '@chakra-ui/react';
import TransactionIcon from './transaction-icon';
import TransactionText from './transaction-text';
import { TransactionType } from '@/constants/transaction-types';
import { Item } from '@/constants/items';

type Props = {
  type: TransactionType;
  description: string;
  item?: Item;
};

export default function TransactionIconWithText(props: Props) {
  return (
    <HStack>
      <TransactionIcon type={props.type} item={props.item} />
      <TransactionText type={props.type} description={props.description} />
    </HStack>
  );
}
