import { Box, ButtonGroup, Flex } from '@chakra-ui/react';
import CustomContainer from './custom-container';
import NavbarDrawer from './navbar-drawer';
import ThemeButton from './theme-button';
import NotificationsDrawer from './notifications-drawer';
import AuthMenu from '@/features/auth/components/auth-menu';

export default function CustomHeader() {
  return (
    <Box as='header' bg='bg' position='sticky' top='0' zIndex='sticky'>
      <CustomContainer>
        <Flex justify='space-between'>
          <NavbarDrawer />
          <ButtonGroup size='xs' variant='ghost'>
            <ThemeButton />
            <NotificationsDrawer />
            <AuthMenu />
          </ButtonGroup>
        </Flex>
      </CustomContainer>
    </Box>
  );
}
