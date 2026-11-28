'use client';

import { useTranslations } from 'next-intl';
import { IconButton, Menu, Portal } from '@chakra-ui/react';
import { LuEllipsis } from 'react-icons/lu';
import { useDialogContext } from '@/providers/dialog-provider';

type Props = {
  actions: {
    disabled?: boolean;
    action: string;
    dialog: string;
    icon: React.ReactNode;
    body: React.ReactNode;
  }[];
};

export default function CustomActions(props: Props) {
  const t = useTranslations();

  const { openDialog } = useDialogContext();

  const actionToTitle = (action: string, dialog: string) =>
    t(`actions.${action}`) + ' ' + t(`dialogs.${dialog}`);

  const openActionDialog = (
    action: string,
    dialog: string,
    body: React.ReactNode,
  ) => openDialog({ title: actionToTitle(action, dialog), body });

  return (
    <Menu.Root positioning={{ placement: 'bottom-end' }}>
      <Menu.Trigger asChild focusRing='none'>
        <IconButton size='2xs' variant='ghost'>
          <LuEllipsis />
        </IconButton>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            {props.actions.map((action) => (
              <Menu.Item
                key={action.action}
                value={action.action}
                disabled={action.disabled}
                onSelect={() =>
                  openActionDialog(action.action, action.dialog, action.body)
                }
              >
                {action.icon}
                {actionToTitle(action.action, action.dialog)}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
