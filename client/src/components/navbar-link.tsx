'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button, HStack, useDrawerContext } from '@chakra-ui/react';
import { LuChevronDown, LuChevronRight, LuDot } from 'react-icons/lu';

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

  const closeDrawer = () => setDrawerOpen(false);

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
            onClick={closeDrawer}
          >
            <Link href={`/${link.page}${link.tab ? '/' + link.tab : ''}`}>
              <HStack>
                <LuDot />
                {t(`pages.${link.page}`)}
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
      onClick={closeDrawer}
    >
      <Link href={`/${props.page}`}>
        <HStack>
          {props.icon}
          {t(`pages.${props.page}`)}
        </HStack>
      </Link>
    </Button>
  );
}
