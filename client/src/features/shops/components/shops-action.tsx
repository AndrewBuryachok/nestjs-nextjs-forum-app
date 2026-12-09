import { PAGE_TABS_MAP } from '@/config/navigation';
import CustomAction from '@/components/custom-action';
import CreateShopForm from '../forms/create-shop-form';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.shops;
};

export default function ShopsAction(props: Props) {
  return (
    <CustomAction
      action='create'
      dialog='shop'
      body={<CreateShopForm isAll={props.tab === 'all'} />}
    />
  );
}
