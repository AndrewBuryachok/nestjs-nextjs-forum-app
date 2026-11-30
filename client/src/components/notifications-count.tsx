import { Circle } from '@chakra-ui/react';

type Props = {
  count: number;
};

export default function NotificationsCount(props: Props) {
  if (!props.count) {
    return null;
  }

  return (
    <Circle bg='red.500' color='white' fontSize='2xs' size='4'>
      {props.count > 9 ? '9+' : props.count}
    </Circle>
  );
}
