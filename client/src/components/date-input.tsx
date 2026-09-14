'use client';

import { ClientOnly, Input, Skeleton } from '@chakra-ui/react';
import { parseDate, parseTime } from '@/lib/date';

type Props = {
  date: string;
};

export default function DateInput(props: Props) {
  const date = new Date(props.date);

  const value = parseDate(date) + ' ' + parseTime(date);

  return (
    <ClientOnly fallback={<Skeleton h='10' w='full' />}>
      <Input readOnly value={value} />
    </ClientOnly>
  );
}
