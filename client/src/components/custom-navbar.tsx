import { Stack } from '@chakra-ui/react';
import {
  LuBuilding,
  LuLandPlot,
  LuStore,
  LuUsers,
  LuWallet,
} from 'react-icons/lu';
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
    {
      page: 'property',
      icon: <LuLandPlot />,
      links: [{ page: 'plots' }, { page: 'rents' }],
    },
    {
      page: 'trade',
      icon: <LuStore />,
      links: [{ page: 'products' }, { page: 'shops' }],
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
