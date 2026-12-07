import { HStack } from '@chakra-ui/react';
import { BaseCardWithUser, BaseCardWithUserAndBalance } from '../types';
import UserAvatar from '@/features/users/components/user-avatar';
import CustomText from '@/components/custom-text';
import CurrencyText from '@/components/currency-text';

type Props = {
  card: BaseCardWithUser | BaseCardWithUserAndBalance;
};

export default function CardsOption(props: Props) {
  return (
    <HStack>
      <UserAvatar user={props.card.user} />
      <div>
        <CustomText bold text={props.card.user.nick} />
        <CustomText muted text={props.card.name} />
      </div>
      {'balance' in props.card && <CurrencyText value={props.card.balance} />}
    </HStack>
  );
}
