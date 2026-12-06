import { Stack } from '@chakra-ui/react';
import { LuBuilding, LuUsers, LuWallet } from 'react-icons/lu';
import NavbarLink from './navbar-link';

export default function CustomNavbar() {
  const links = [
    { page: 'towns', icon: <LuBuilding />, links: [{ page: 'towns' }] },
    {
      page: 'wallet',
      icon: <LuWallet />,
      links: [
        { page: 'cards', tab: '/my' },
        { page: 'transactions', tab: '/my' },
      ],
    },
    { page: 'users', icon: <LuUsers /> },
  ];

  return (
    <Stack>
      {links.map((link) => (
        <NavbarLink key={link.page} {...link} />
      ))}
    </Stack>
  );
}
