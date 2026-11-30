'use client';

import { Circle, Float } from '@chakra-ui/react';
import { useMqttContext } from '@/providers/mqtt-provider';

type Props = {
  id: number;
};

export default function UsersCircle(props: Props) {
  const { loading, users } = useMqttContext();

  const bg = users.has(props.id) ? 'green.500' : 'red.500';

  return (
    <Float>
      <Circle bg={loading ? 'fg.muted' : bg} size='2' />
    </Float>
  );
}
