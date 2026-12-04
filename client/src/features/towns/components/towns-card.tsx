import { useTranslations } from 'next-intl';
import { Card } from '@chakra-ui/react';
import { PAGE_TABS_MAP } from '@/config/navigation';
import { Town } from '../types';
import CardWrapper from '@/components/card-wrapper';
import PlaceIconWithText from '@/features/places/components/place-icon-with-text';
import UserAvatarWithNickAndText from '@/features/users/components/user-avatar-with-nick-and-text';
import TownsActions from './towns-actions';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.towns;
  town: Town;
};

export default function TownsCard(props: Props) {
  const t = useTranslations();

  return (
    <CardWrapper>
      <Card.Header>
        <PlaceIconWithText place={props.town} />
      </Card.Header>
      <Card.Body>
        <UserAvatarWithNickAndText
          user={props.town.user}
          text={t('columns.mayor')}
        />
      </Card.Body>
      <Card.Footer justifyContent='flex-end'>
        <TownsActions tab={props.tab} town={props.town} />
      </Card.Footer>
    </CardWrapper>
  );
}
