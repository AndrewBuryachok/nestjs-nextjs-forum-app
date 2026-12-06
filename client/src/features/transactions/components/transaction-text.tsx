import { useTranslations } from 'next-intl';
import CustomText from '@/components/custom-text';
import { TransactionType } from '@/constants/transaction-types';

type Props = {
  type: TransactionType;
  description: string;
};

export default function TransactionText(props: Props) {
  const t = useTranslations();

  return props.description ? (
    <div>
      <CustomText bold text={t(`transactionTypes.${props.type}`)} />
      <CustomText muted text={props.description} />
    </div>
  ) : (
    <CustomText bold text={t(`transactionTypes.${props.type}`)} />
  );
}
