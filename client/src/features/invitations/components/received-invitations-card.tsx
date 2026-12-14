import { useTranslations } from 'next-intl';
import { Card, Flex } from '@chakra-ui/react';
import { Town } from '@/features/towns/types';
import CardWrapper from '@/components/card-wrapper';
import PlaceIconWithText from '@/features/places/components/place-icon-with-text';
import LevelBadge from '@/features/towns/components/level-badge';
import UserAvatarWithNickAndText from '@/features/users/components/user-avatar-with-nick-and-text';
import ReceivedInvitationsActions from './received-invitations-actions';

type Props = {
  town: Town;
};

export default function ReceivedInvitationsCard(props: Props) {
  const t = useTranslations();

  return (
    <CardWrapper>
      <Card.Header>
        <Flex justify='space-between'>
          <PlaceIconWithText place={props.town} />
          <div>
            <LevelBadge level={props.town.level} />
          </div>
        </Flex>
      </Card.Header>
      <Card.Body>
        <UserAvatarWithNickAndText
          user={props.town.user}
          text={t('columns.mayor')}
        />
      </Card.Body>
      <Card.Footer justifyContent='flex-end'>
        <ReceivedInvitationsActions town={props.town} />
      </Card.Footer>
    </CardWrapper>
  );
}
