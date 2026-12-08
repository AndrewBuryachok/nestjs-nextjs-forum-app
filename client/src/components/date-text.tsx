'use client';

import { ClientOnly } from '@chakra-ui/react';
import { parseDate, parseTime } from '@/lib/date';

type Props = {
  date: string;
};

export default function DateText(props: Props) {
  const date = new Date(props.date);

  const value = parseDate(date) + ' ' + parseTime(date);

  return <ClientOnly>{value}</ClientOnly>;
}
