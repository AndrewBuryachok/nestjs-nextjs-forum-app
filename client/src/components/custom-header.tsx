import {
  Box,
  ButtonGroup,
  Container,
  Flex,
  IconButton,
} from '@chakra-ui/react';
import { LuBell, LuMenu, LuUser } from 'react-icons/lu';
import ThemeButton from './theme-button';

export default function CustomHeader() {
  return (
    <Box as='header' bg='bg' position='sticky' top='0' zIndex='sticky'>
      <Container maxW='5xl' p='4'>
        <Flex justify='space-between'>
          <IconButton size='xs' variant='ghost'>
            <LuMenu />
          </IconButton>
          <ButtonGroup size='xs' variant='ghost'>
            <ThemeButton />
            <IconButton>
              <LuBell />
            </IconButton>
            <IconButton>
              <LuUser />
            </IconButton>
          </ButtonGroup>
        </Flex>
      </Container>
    </Box>
  );
}
