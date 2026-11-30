import { useTranslations } from 'next-intl';
import { IconButton } from '@chakra-ui/react';
import { LuBell } from 'react-icons/lu';
import CustomDrawer from './custom-drawer';
import CustomNotifications from './custom-notifications';
import NotificationsCircle from './notifications-circle';

export default function NotificationsDrawer() {
  const t = useTranslations();

  return (
    <CustomDrawer
      placement='end'
      title={t('drawers.notifications.title')}
      body={<CustomNotifications />}
    >
      <IconButton>
        <LuBell />
        <NotificationsCircle />
      </IconButton>
    </CustomDrawer>
  );
}
