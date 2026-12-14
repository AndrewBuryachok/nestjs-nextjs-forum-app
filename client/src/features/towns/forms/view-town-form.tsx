import { useTranslations } from 'next-intl';
import { Field, Input } from '@chakra-ui/react';
import { Town } from '../types';
import ViewForm from '@/components/view-form';
import UserInput from '@/features/users/components/user-input';
import PlaceInput from '@/features/places/components/place-input';
import LevelBadge from '../components/level-badge';
import DateInput from '@/components/date-input';

type Props = {
  town: Town;
};

export default function ViewTownForm(props: Props) {
  const t = useTranslations();

  return (
    <ViewForm>
      <Field.Root>
        <Field.Label>{t('columns.id')}</Field.Label>
        <Input readOnly value={props.town.id} />
      </Field.Root>
      <Field.Root>
        <Field.Label>{t('columns.mayor')}</Field.Label>
        <UserInput user={props.town.user} />
      </Field.Root>
      <Field.Root>
        <Field.Label>{t('columns.town')}</Field.Label>
        <PlaceInput place={props.town} />
      </Field.Root>
      <Field.Root>
        <Field.Label>{t('columns.level')}</Field.Label>
        <LevelBadge level={props.town.level} />
      </Field.Root>
      <Field.Root>
        <Field.Label>{t('columns.created')}</Field.Label>
        <DateInput date={props.town.createdAt} />
      </Field.Root>
    </ViewForm>
  );
}
