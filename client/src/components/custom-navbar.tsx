import { Stack } from '@chakra-ui/react';
import { LuUsers } from 'react-icons/lu';
import NavbarLink from './navbar-link';

export default function CustomNavbar() {
  const links = [{ page: 'users', icon: <LuUsers /> }];

  return (
    <Stack>
      {links.map((link) => (
        <NavbarLink key={link.page} {...link} />
      ))}
    </Stack>
  );
}
