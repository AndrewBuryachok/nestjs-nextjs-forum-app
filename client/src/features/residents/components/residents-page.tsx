import { PAGE_TABS_MAP } from '@/config/navigation';
import CustomPage from '@/components/custom-page';
import ResidentsGallery from './residents-gallery';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.residents;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default function ResidentsPage(props: Props) {
  return (
    <CustomPage
      page='residents'
      tab={props.tab}
      gallery={
        <ResidentsGallery tab={props.tab} searchParams={props.searchParams} />
      }
    />
  );
}
