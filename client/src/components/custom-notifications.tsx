'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Stack, Tabs } from '@chakra-ui/react';
import { useMqttContext } from '@/providers/mqtt-provider';
import NotificationsCount from './notifications-count';
import NotificationsTimeline from './notifications-timeline';

export default function CustomNotifications() {
  const t = useTranslations();

  const tabs = ['my', 'public'];
  const [tab, setTab] = useState(tabs[0]);

  const { notifications } = useMqttContext();

  const groupedNotifications = (i: number) =>
    new Map(
      [...notifications].filter(([key]) => !!Number(key.split('/')[0]) !== !!i),
    );

  return (
    <Stack>
      <Tabs.Root fitted value={tab} onValueChange={(e) => setTab(e.value)}>
        <Tabs.List>
          {tabs.map((tab, index) => (
            <Tabs.Trigger key={tab} value={tab}>
              {t(`tabs.${tab}`)}
              <NotificationsCount count={groupedNotifications(index).size} />
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </Tabs.Root>
      <NotificationsTimeline
        notifications={groupedNotifications(tabs.indexOf(tab))}
      />
    </Stack>
  );
}
