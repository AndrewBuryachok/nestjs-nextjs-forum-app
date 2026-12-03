import { Text } from '@chakra-ui/react';
import { Color } from '@/constants/colors';

type Props = {
  bold?: true;
  muted?: true;
  color?: Color;
  text: React.ReactNode;
};

export default function CustomText(props: Props) {
  const color = props.muted ? 'fg.muted' : props.color && `${props.color}.500`;

  const fontWeight = props.bold && 'bold';

  return (
    <Text color={color} fontSize='xs' fontWeight={fontWeight}>
      {props.text}
    </Text>
  );
}
