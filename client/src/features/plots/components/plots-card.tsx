import { useTranslations } from 'next-intl';
import { Card, Flex } from '@chakra-ui/react';
import { PAGE_TABS_MAP } from '@/config/navigation';
import { Plot } from '../types';
import CardWrapper from '@/components/card-wrapper';
import PlaceIconWithText from '@/features/places/components/place-icon-with-text';
import CurrencyText from '@/components/currency-text';
import UserAvatarWithNickAndText from '@/features/users/components/user-avatar-with-nick-and-text';
import PlotsActions from './plots-actions';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.plots;
  plot: Plot;
};

export default function PlotsCard(props: Props) {
  const t = useTranslations();

  return (
    <CardWrapper>
      <Card.Header>
        <Flex justify='space-between'>
          <PlaceIconWithText place={props.plot} />
          <CurrencyText value={props.plot.price} />
        </Flex>
      </Card.Header>
      <Card.Body>
        <UserAvatarWithNickAndText
          user={props.plot.user}
          text={t('columns.owner')}
        />
      </Card.Body>
      <Card.Footer justifyContent='flex-end'>
        <PlotsActions tab={props.tab} plot={props.plot} />
      </Card.Footer>
    </CardWrapper>
  );
}
