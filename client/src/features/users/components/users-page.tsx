import { PAGE_TABS_MAP } from '@/config/navigation';
import CustomPage from '@/components/custom-page';
import UsersGallery from './users-gallery';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.users;
};

export default function UsersPage(props: Props) {
  return (
    <CustomPage
      page='users'
      tab={props.tab}
      gallery={<UsersGallery tab={props.tab} />}
    />
  );
}
