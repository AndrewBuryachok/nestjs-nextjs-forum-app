'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Field } from '@chakra-ui/react';
import { Order } from '../types';
import { takeMyOrderAction, takeUserOrderAction } from '../actions';
import { takeOrderSchema, TakeOrderType } from '../schema';
import { useSelectAllUsers } from '@/features/users/hooks';
import { useSelectMyCards, useSelectUserCards } from '@/features/cards/hooks';
import { useDialogContext } from '@/providers/dialog-provider';
import { toaster } from '@/components/ui/toaster';
import CustomForm from '@/components/custom-form';
import UsersCombobox from '@/features/users/components/users-combobox';
import CardsCombobox from '@/features/cards/components/cards-combobox';

type Props = {
  order: Order;
  isAll: boolean;
};

export default function TakeOrderForm(props: Props) {
  const t = useTranslations();

  const router = useRouter();

  const { closeDialog } = useDialogContext();

  const form = useForm<TakeOrderType>({
    resolver: zodResolver(takeOrderSchema),
    defaultValues: {
      orderId: props.order.id,
    },
  });

  const [userId, setUserId] = useState(0);

  useEffect(() => {
    form.setValue('cardId', 0);
  }, [userId]);

  const onSubmit = form.handleSubmit(async (data) => {
    const res = props.isAll
      ? await takeUserOrderAction({ ...data, userId })
      : await takeMyOrderAction(data);
    if (res.data) {
      if (res.data.ok) {
        const title = t('toasts.orders.take.success');
        toaster.success({ title });
        router.refresh();
        closeDialog();
      } else {
        const title = res.data.message ?? t('toasts.orders.take.failure');
        toaster.error({ title });
      }
    }
  });

  const users = useSelectAllUsers(props.isAll);
  const cards = props.isAll ? useSelectUserCards(userId) : useSelectMyCards();

  return (
    <CustomForm loading={form.formState.isSubmitting} onSubmit={onSubmit}>
      {props.isAll && (
        <Field.Root required>
          <Field.Label>
            {t('columns.user')}
            <Field.RequiredIndicator />
          </Field.Label>
          <UsersCombobox
            data={users.data}
            loading={users.isLoading}
            placeholder={t('columns.user')}
            value={userId}
            setValue={setUserId}
          />
        </Field.Root>
      )}
      <Field.Root disabled={props.isAll && !userId} required>
        <Field.Label>
          {t('columns.card')}
          <Field.RequiredIndicator />
        </Field.Label>
        <Controller
          control={form.control}
          name='cardId'
          render={({ field }) => (
            <CardsCombobox
              data={cards.data}
              loading={cards.isLoading}
              placeholder={t('columns.card')}
              value={field.value}
              setValue={field.onChange}
            />
          )}
        />
      </Field.Root>
    </CustomForm>
  );
}
