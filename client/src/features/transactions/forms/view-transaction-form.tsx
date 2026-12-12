import { useTranslations } from 'next-intl';
import { Field, Input, InputGroup } from '@chakra-ui/react';
import { Transaction } from '../types';
import ViewForm from '@/components/view-form';
import CardInput from '@/features/cards/components/card-input';
import UserInput from '@/features/users/components/user-input';
import BankInput from '@/components/bank-input';
import TransactionIcon from '../components/transaction-icon';
import CurrencyInput from '@/components/currency-input';
import DateInput from '@/components/date-input';

type Props = {
  transaction: Transaction;
};

export default function ViewTransactionForm(props: Props) {
  const t = useTranslations();

  return (
    <ViewForm>
      <Field.Root>
        <Field.Label>{t('columns.id')}</Field.Label>
        <Input readOnly value={props.transaction.id} />
      </Field.Root>
      <Field.Root>
        <Field.Label>{t('columns.sender')}</Field.Label>
        {props.transaction.senderUser && props.transaction.senderCard ? (
          <CardInput
            user={props.transaction.senderUser}
            card={props.transaction.senderCard}
          />
        ) : props.transaction.bankerUser ? (
          <UserInput user={props.transaction.bankerUser} />
        ) : (
          <BankInput />
        )}
      </Field.Root>
      <Field.Root>
        <Field.Label>{t('columns.receiver')}</Field.Label>
        {props.transaction.receiverUser && props.transaction.receiverCard ? (
          <CardInput
            user={props.transaction.receiverUser}
            card={props.transaction.receiverCard}
          />
        ) : props.transaction.bankerUser ? (
          <UserInput user={props.transaction.bankerUser} />
        ) : (
          <BankInput />
        )}
      </Field.Root>
      <Field.Root>
        <Field.Label>{t('columns.type')}</Field.Label>
        <InputGroup
          startAddon={
            <TransactionIcon
              type={props.transaction.type}
              item={props.transaction.item}
            />
          }
        >
          <Input
            readOnly
            value={t(`transactionTypes.${props.transaction.type}`)}
          />
        </InputGroup>
      </Field.Root>
      <Field.Root>
        <Field.Label>{t('columns.sum')}</Field.Label>
        <CurrencyInput value={props.transaction.sum} />
      </Field.Root>
      <Field.Root>
        <Field.Label>{t('columns.description')}</Field.Label>
        <Input readOnly value={props.transaction.description || '-'} />
      </Field.Root>
      <Field.Root>
        <Field.Label>{t('columns.created')}</Field.Label>
        <DateInput date={props.transaction.createdAt} />
      </Field.Root>
    </ViewForm>
  );
}
