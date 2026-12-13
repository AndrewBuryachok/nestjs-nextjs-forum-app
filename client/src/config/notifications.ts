export const NOTIFICATION_TABS_MAP = {
  cards: {
    add: 'my',
    remove: 'my',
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
