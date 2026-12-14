export const NOTIFICATION_TABS_MAP = {
  applications: {
    create: 'received',
    accept: 'sent',
    reject: 'sent',
  },
  cards: {
    add: 'my',
    remove: 'my',
  },
  invitations: {
    create: 'received',
    accept: 'sent',
    reject: 'sent',
  },
  lockers: {
    create: 'main',
  },
  orders: {
    create: 'main',
    take: 'my',
    cancel: 'my',
    execute: 'my',
    complete: 'my',
  },
  plots: {
    create: 'main',
  },
  products: {
    create: 'main',
  },
  rents: {
    create: 'my',
    continue: 'my',
    complete: 'my',
    remind: 'my',
    expire: 'my',
  },
  shops: {
    create: 'main',
  },
  towns: {
    create: 'main',
  },
  transactions: {
    create: 'my',
    transfer: 'my',
  },
} as Record<string, Record<string, string>>;
