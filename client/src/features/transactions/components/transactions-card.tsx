import { useTranslations } from 'next-intl';
import { Card, Flex, SimpleGrid } from '@chakra-ui/react';
import { PAGE_TABS_MAP } from '@/config/navigation';
import { Transaction } from '../types';
import CardWrapper from '@/components/card-wrapper';
import TransactionIconWithText from './transaction-icon-with-text';
import CurrencyText from '@/components/currency-text';
import UserAvatarWithNickAndText from '@/features/users/components/user-avatar-with-nick-and-text';
import BankIconWithText from '@/components/bank-icon-with-text';
import TransactionsActions from './transactions-actions';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.transactions;
  transaction: Transaction;
};

export default function TransactionsCard(props: Props) {
  const t = useTranslations();

  return (
    <CardWrapper>
      <Card.Header>
        <Flex justify='space-between'>
          <TransactionIconWithText
            type={props.transaction.type}
            description={props.transaction.description}
            item={props.transaction.item}
          />
          <CurrencyText
            isFrom={props.transaction.isFrom}
            isTo={props.transaction.isTo}
            value={props.transaction.sum}
          />
        </Flex>
      </Card.Header>
      <Card.Body>
        <SimpleGrid columns={2}>
          {props.transaction.senderUser && props.transaction.senderCard ? (
            <UserAvatarWithNickAndText
              user={props.transaction.senderUser}
              text={t('columns.sender')}
            />
          ) : props.transaction.bankerUser ? (
            <UserAvatarWithNickAndText
              user={props.transaction.bankerUser}
              text={t('columns.banker')}
            />
          ) : (
            <BankIconWithText />
          )}
          {props.transaction.receiverUser && props.transaction.receiverCard ? (
            <UserAvatarWithNickAndText
              user={props.transaction.receiverUser}
              text={t('columns.receiver')}
            />
          ) : props.transaction.bankerUser ? (
            <UserAvatarWithNickAndText
              user={props.transaction.bankerUser}
              text={t('columns.banker')}
            />
          ) : (
            <BankIconWithText />
          )}
        </SimpleGrid>
      </Card.Body>
      <Card.Footer justifyContent='flex-end'>
        <TransactionsActions tab={props.tab} transaction={props.transaction} />
      </Card.Footer>
    </CardWrapper>
  );
}
