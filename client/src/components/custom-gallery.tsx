import { Fragment } from 'react';
import { PAGE_TABS_MAP } from '@/config/navigation';
import { Data } from '@/types/data';
import { get } from '@/lib/api';
import GalleryWrapper from './gallery-wrapper';
import CustomEmptyState from './custom-empty-state';

type Props<T> = {
  page: keyof typeof PAGE_TABS_MAP;
  tab: string;
  render: (value: T) => React.ReactNode;
};

export default async function CustomGallery<T extends Data>(props: Props<T>) {
  const route = `/${props.page}/${props.tab}`.replace('/main', '');

  const data = await get<T>(route);

  return (
    <>
      <GalleryWrapper>
        {data.map((value) => (
          <Fragment key={value.id}>{props.render(value)}</Fragment>
        ))}
      </GalleryWrapper>
      {!data.length && <CustomEmptyState page={props.page} />}
    </>
  );
}
