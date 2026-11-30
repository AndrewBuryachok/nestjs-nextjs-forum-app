'use client';

import { useTranslations } from 'next-intl';
import { IconButton, Menu, Portal } from '@chakra-ui/react';
import { LuLock, LuLogIn, LuLogOut, LuUser, LuUserPen } from 'react-icons/lu';
import { useAuthContext } from '@/providers/auth-provider';
import { useDialogContext } from '@/providers/dialog-provider';
import UserAvatar from '@/features/users/components/user-avatar';
import AuthForm from '../forms/auth-form';
import EditMyProfileForm from '@/features/users/forms/edit-my-profile-form';
import ChangeMyPasswordForm from '@/features/users/forms/change-my-password-form';
import LogoutForm from '../forms/logout-form';

export default function AuthMenu() {
  const t = useTranslations();

  const { user } = useAuthContext();

  const { openDialog } = useDialogContext();

  const openLoginDialog = () =>
    openDialog({ title: t('dialogs.login'), body: <AuthForm /> });

  const openProfileDialog = () =>
    openDialog({
      title: t('actions.edit') + ' ' + t('dialogs.profile'),
      body: <EditMyProfileForm />,
    });

  const openPasswordDialog = () =>
    openDialog({
      title: t('actions.change') + ' ' + t('dialogs.password'),
      body: <ChangeMyPasswordForm />,
    });

  const openLogoutDialog = () =>
    openDialog({ title: t('dialogs.logout'), body: <LogoutForm /> });

  return (
    <Menu.Root positioning={{ placement: 'bottom-end' }}>
      <Menu.Trigger asChild={!user} cursor='pointer' focusRing='none'>
        {!user ? (
          <IconButton>
            <LuUser />
          </IconButton>
        ) : (
          <UserAvatar withoutCircle user={user} />
        )}
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content zIndex='sticky'>
            {!user ? (
              <Menu.Item value='login' onSelect={openLoginDialog}>
                <LuLogIn />
                {t('dialogs.login')}
              </Menu.Item>
            ) : (
              <>
                <Menu.Item value='profile' onSelect={openProfileDialog}>
                  <LuUserPen />
                  {t('actions.edit')} {t('dialogs.profile')}
                </Menu.Item>
                <Menu.Item value='password' onSelect={openPasswordDialog}>
                  <LuLock />
                  {t('actions.change')} {t('dialogs.password')}
                </Menu.Item>
                <Menu.Item value='logout' onSelect={openLogoutDialog}>
                  <LuLogOut />
                  {t('dialogs.logout')}
                </Menu.Item>
              </>
            )}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
