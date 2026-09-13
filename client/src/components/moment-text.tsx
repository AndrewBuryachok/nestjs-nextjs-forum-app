'use client';

import { useFormatter, useNow } from 'next-intl';
import { ClientOnly } from '@chakra-ui/react';

type Props = {
  date: string;
};

export default function MomentText(props: Props) {
  const format = useFormatter();

  const now = useNow();

  const date = new Date(props.date);

  return <ClientOnly>{format.relativeTime(date, now)}</ClientOnly>;
}
