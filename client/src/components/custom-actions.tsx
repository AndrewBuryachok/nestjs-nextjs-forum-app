'use client';

import { useTranslations } from 'next-intl';
import {
  Button,
  ButtonGroup,
  IconButton,
  Menu,
  Portal,
} from '@chakra-ui/react';
import { LuEllipsis } from 'react-icons/lu';
import { useDialogContext } from '@/providers/dialog-provider';

type Props = {
  actions: {
    button?: true;
    danger?: true;
    green?: true;
    red?: true;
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

  const actions = props.actions.map((action) => ({
    ...action,
    onClick: () => openActionDialog(action.action, action.dialog, action.body),
  }));

  const buttons = actions.filter((action) => action.button);

  const items = actions.filter((action) => !action.button);

  return (
    <ButtonGroup size='2xs' variant='ghost'>
      {buttons.map((button) => (
        <Button
          key={button.action}
          colorPalette={button.green ? 'green' : button.red ? 'red' : undefined}
          disabled={button.disabled}
          onClick={button.onClick}
        >
          {button.icon}
          {t(`actions.${button.action}`)}
        </Button>
      ))}
      <Menu.Root positioning={{ placement: 'bottom-end' }}>
        <Menu.Trigger asChild focusRing='none'>
          <IconButton>
            <LuEllipsis />
          </IconButton>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content>
              {items.map((item) => (
                <Menu.Item
                  key={item.action}
                  value={item.action}
                  color={item.danger && 'fg.error'}
                  _hover={item.danger && { bg: 'bg.error', color: 'fg.error' }}
                  disabled={item.disabled}
                  onSelect={item.onClick}
                >
                  {item.icon}
                  {actionToTitle(item.action, item.dialog)}
                </Menu.Item>
              ))}
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>
    </ButtonGroup>
  );
}
