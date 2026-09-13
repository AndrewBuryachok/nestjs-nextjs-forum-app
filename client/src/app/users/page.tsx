import { generateUsersMetadata } from '@/features/users/metadata';
import UsersPage from '@/features/users/components/users-page';

export function generateMetadata() {
  return generateUsersMetadata({ tab: 'main' });
}

export default function Page() {
  return <UsersPage tab='main' />;
}
