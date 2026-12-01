'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  Button,
  ButtonGroup,
  HStack,
  Skeleton,
  SkeletonText,
  Timeline,
  useDrawerContext,
} from '@chakra-ui/react';
import { useMqttContext } from '@/providers/mqtt-provider';
import CustomEmptyState from './custom-empty-state';
import CustomSeparator from './custom-separator';
import NotificationAvatar from './notification-avatar';
import NotificationNick from './notification-nick';
import CustomText from './custom-text';
import { parseNotification } from '@/lib/notifications';
import { parseDate, parseTime } from '@/lib/date';

type Props = {
  notifications: Map<string, string>;
};

export default function NotificationsTimeline(props: Props) {
  const t = useTranslations();

  const { setOpen: setDrawerOpen } = useDrawerContext();

  const closeDrawer = () => setDrawerOpen(false);

  const { loading, clearNotification } = useMqttContext();

  const clearAll = () => props.notifications.keys().forEach(clearNotification);

  if (loading) {
    return (
      <Timeline.Root>
        {Array.from({ length: 5 }).map((_, i) => (
          <Timeline.Item key={i}>
            <Timeline.Connector>
              <Skeleton h='8' w='8' />
            </Timeline.Connector>
            <Timeline.Content>
              <SkeletonText noOfLines={2} />
              <HStack>
                <Skeleton h='6' w='24' />
                <Skeleton h='6' w='24' />
              </HStack>
            </Timeline.Content>
          </Timeline.Item>
        ))}
      </Timeline.Root>
    );
  }

  if (!props.notifications.size) {
    return <CustomEmptyState page='notifications' />;
  }

  const parsedNotifications = [...props.notifications]
    .map(([key, date]) => parseNotification(key, date))
    .toSorted((a, b) => b.date.getTime() - a.date.getTime());

  const groupedNotifications = Object.entries(
    Object.groupBy(parsedNotifications, (n) => parseDate(n.date)),
  );

  return (
    <>
      <Button colorPalette='red' size='xs' variant='ghost' onClick={clearAll}>
        {t('buttons.markAllAsRead')}
      </Button>
      {groupedNotifications.map(([key, value]) => (
        <Fragment key={key}>
          <CustomSeparator text={key} />
          <Timeline.Root>
            {value?.map((n) => (
              <Timeline.Item key={n.key}>
                <Timeline.Connector>
                  <NotificationAvatar userId={n.fromUserId} />
                </Timeline.Connector>
                <Timeline.Content>
                  <Timeline.Title>
                    <NotificationNick userId={n.fromUserId} />
                    <CustomText muted text={parseTime(n.date)} />
                  </Timeline.Title>
                  <Timeline.Description>
                    {t(`notifications.${n.page}.${n.action}`)}
                  </Timeline.Description>
                  <ButtonGroup size='2xs' variant='ghost'>
                    <Button asChild colorPalette='blue' onClick={closeDrawer}>
                      <Link href={n.link}>{t('actions.view')}</Link>
                    </Button>
                    <Button
                      colorPalette='red'
                      onClick={() => clearNotification(n.key)}
                    >
                      {t('actions.delete')}
                    </Button>
                  </ButtonGroup>
                </Timeline.Content>
              </Timeline.Item>
            ))}
          </Timeline.Root>
        </Fragment>
      ))}
    </>
  );
}
