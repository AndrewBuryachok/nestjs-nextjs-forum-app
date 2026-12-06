import { HStack } from '@chakra-ui/react';
import TransactionIcon from './transaction-icon';
import TransactionText from './transaction-text';
import { TransactionType } from '@/constants/transaction-types';

type Props = {
  type: TransactionType;
  description: string;
};

export default function TransactionIconWithText(props: Props) {
  return (
    <HStack>
      <TransactionIcon type={props.type} />
      <TransactionText type={props.type} description={props.description} />
    </HStack>
  );
}
