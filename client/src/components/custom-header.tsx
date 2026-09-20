import { Box, ButtonGroup, Flex, IconButton } from '@chakra-ui/react';
import { LuBell } from 'react-icons/lu';
import CustomContainer from './custom-container';
import NavbarDrawer from './navbar-drawer';
import ThemeButton from './theme-button';
import AuthMenu from '@/features/auth/components/auth-menu';

export default function CustomHeader() {
  return (
    <Box as='header' bg='bg' position='sticky' top='0' zIndex='sticky'>
      <CustomContainer>
        <Flex justify='space-between'>
          <NavbarDrawer />
          <ButtonGroup size='xs' variant='ghost'>
            <ThemeButton />
            <IconButton>
              <LuBell />
            </IconButton>
            <AuthMenu />
          </ButtonGroup>
        </Flex>
      </CustomContainer>
    </Box>
  );
}
