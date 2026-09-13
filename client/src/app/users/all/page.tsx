import { generateUsersMetadata } from '@/features/users/metadata';
import UsersPage from '@/features/users/components/users-page';

export function generateMetadata() {
  return generateUsersMetadata({ tab: 'all' });
}

export default function Page() {
  return <UsersPage tab='all' />;
}
