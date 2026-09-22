import { Role } from '@/constants/roles';

export const PAGE_TABS_MAP = {
  users: {
    main: { public: true },
    all: { roles: [Role.ADMIN] },
  },
};
