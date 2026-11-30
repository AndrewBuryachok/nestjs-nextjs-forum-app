'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button, HStack, useDrawerContext } from '@chakra-ui/react';
import { LuChevronDown, LuChevronRight, LuDot } from 'react-icons/lu';
import { useMqttContext } from '@/providers/mqtt-provider';
import NotificationsCount from './notifications-count';

type Props = {
  page: string;
  icon: React.ReactNode;
  links?: { page: string; tab?: string }[];
};

export default function NavbarLink(props: Props) {
  const t = useTranslations();

  const [open, setOpen] = useState(false);

  const page = usePathname().split('/')[1];

  const { setOpen: setDrawerOpen } = useDrawerContext();

  const { notifications, clearNotification } = useMqttContext();

  const filterNotifications = (pages: string[]) =>
    [...notifications.keys()].filter((key) =>
      pages.find((page) => page === key.split('/')[1]),
    );

  const onClick = (page: string) => {
    filterNotifications([page]).forEach(clearNotification);
    setDrawerOpen(false);
  };

  return props.links ? (
    <>
      <Button
        justifyContent='space-between'
        size='xs'
        variant={
          props.links.find((link) => link.page === page) ? 'subtle' : 'ghost'
        }
        onClick={() => setOpen((open) => !open)}
      >
        <HStack>
          {props.icon}
          {t(`pages.${props.page}`)}
          <NotificationsCount
            count={
              filterNotifications(props.links.map((link) => link.page)).length
            }
          />
        </HStack>
        {open ? <LuChevronDown /> : <LuChevronRight />}
      </Button>
      {open &&
        props.links.map((link) => (
          <Button
            key={link.page}
            asChild
            justifyContent='flex-start'
            size='xs'
            variant={link.page === page ? 'subtle' : 'ghost'}
            onClick={() => onClick(link.page)}
          >
            <Link href={`/${link.page}${link.tab ? '/' + link.tab : ''}`}>
              <HStack>
                <LuDot />
                {t(`pages.${link.page}`)}
                <NotificationsCount
                  count={filterNotifications([link.page]).length}
                />
              </HStack>
            </Link>
          </Button>
        ))}
    </>
  ) : (
    <Button
      asChild
      justifyContent='flex-start'
      size='xs'
      variant={props.page === page ? 'subtle' : 'ghost'}
      onClick={() => onClick(props.page)}
    >
      <Link href={`/${props.page}`}>
        <HStack>
          {props.icon}
          {t(`pages.${props.page}`)}
          <NotificationsCount
            count={filterNotifications([props.page]).length}
          />
        </HStack>
      </Link>
    </Button>
  );
}
