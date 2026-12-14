import { useTranslations } from 'next-intl';
import { Card } from '@chakra-ui/react';
import { Town } from '@/features/towns/types';
import CardWrapper from '@/components/card-wrapper';
import PlaceIconWithText from '@/features/places/components/place-icon-with-text';
import UserAvatarWithNickAndText from '@/features/users/components/user-avatar-with-nick-and-text';
import SentApplicationsActions from './sent-applications-actions';

type Props = {
  town: Town;
};

export default function SentApplicationsCard(props: Props) {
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
        <SentApplicationsActions town={props.town} />
      </Card.Footer>
    </CardWrapper>
  );
}
