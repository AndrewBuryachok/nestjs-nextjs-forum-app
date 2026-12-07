import { PAGE_TABS_MAP } from '@/config/navigation';
import CustomAction from '@/components/custom-action';
import CreateTransactionForm from '../forms/create-transaction-form';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.transactions;
};

export default function TransactionsAction(props: Props) {
  return props.tab === 'all' ? (
    <CustomAction
      action='create'
      dialog='transaction'
      body={<CreateTransactionForm />}
    />
  ) : null;
}
