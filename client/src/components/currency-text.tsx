import { useTranslations } from 'next-intl';
import CustomText from './custom-text';

type Props = {
  value: number;
};

export default function CurrencyText(props: Props) {
  const t = useTranslations();

  const text = `${props.value} ${t('common.currency')}`;

  return <CustomText big bold text={text} />;
}
