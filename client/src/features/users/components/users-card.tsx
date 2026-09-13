import { Card } from '@chakra-ui/react';
import { PAGE_TABS_MAP } from '@/config/navigation';
import { User } from '../types';
import CardWrapper from '@/components/card-wrapper';

type Props = {
  tab: keyof typeof PAGE_TABS_MAP.users;
  user: User;
};

export default function UsersCard(props: Props) {
  return (
    <CardWrapper>
      <Card.Header>{props.user.nick}</Card.Header>
      <Card.Body>{props.user.roles.length ? props.user.roles : '-'}</Card.Body>
    </CardWrapper>
  );
}
