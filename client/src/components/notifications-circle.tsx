'use client';

import { Circle, Float } from '@chakra-ui/react';
import { useMqttContext } from '@/providers/mqtt-provider';
import NotificationsCount from './notifications-count';

export default function NotificationsCircle() {
  const { loading, notifications } = useMqttContext();

  if (loading) {
    return (
      <Float>
        <Circle bg='fg.muted' size='2' />
      </Float>
    );
  }

  if (!notifications.size) {
    return null;
  }

  return (
    <Float>
      <NotificationsCount count={notifications.size} />
    </Float>
  );
}
