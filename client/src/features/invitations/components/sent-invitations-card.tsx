import { Card, Flex } from '@chakra-ui/react';
import { User } from '@/features/users/types';
import CardWrapper from '@/components/card-wrapper';
import UserAvatarWithNickAndDate from '@/features/users/components/user-avatar-with-nick-and-date';
import RolesBadge from '@/features/users/components/roles-badge';
import SentInvitationsActions from './sent-invitations-actions';

type Props = {
  user: User;
};

export default function SentInvitationsCard(props: Props) {
  return (
    <CardWrapper>
      <Card.Body>
        <Flex justify='space-between'>
          <UserAvatarWithNickAndDate user={props.user} />
          <RolesBadge roles={props.user.roles} />
        </Flex>
      </Card.Body>
      <Card.Footer justifyContent='flex-end'>
        <SentInvitationsActions user={props.user} />
      </Card.Footer>
    </CardWrapper>
  );
}
