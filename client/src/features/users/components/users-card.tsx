import { Card, Flex } from '@chakra-ui/react';
import { PAGE_TABS_MAP } from '@/config/navigation';
import { User } from '../types';
import CardWrapper from '@/components/card-wrapper';
import UserAvatarWithNickAndDate from './user-avatar-with-nick-and-date';
import RolesBadge from './roles-badge';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.users;
  user: User;
};

export default function UsersCard(props: Props) {
  return (
    <CardWrapper>
      <Card.Body>
        <Flex justify='space-between'>
          <UserAvatarWithNickAndDate user={props.user} />
          <RolesBadge roles={props.user.roles} />
        </Flex>
      </Card.Body>
    </CardWrapper>
  );
}
