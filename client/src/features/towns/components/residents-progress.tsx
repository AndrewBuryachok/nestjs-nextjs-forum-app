import { useTranslations } from 'next-intl';
import CustomProgress from '@/components/custom-progress';

type Props = {
  level: number;
  residents: number;
};

export default function ResidentsProgress(props: Props) {
  const t = useTranslations();

  const max = Number(
    process.env.NEXT_PUBLIC_MIN_TOWN_USERS!.split(',')[props.level - 1],
  );

  return (
    <CustomProgress
      value={props.residents}
      max={max}
      label1={t('columns.residents')}
    />
  );
}
