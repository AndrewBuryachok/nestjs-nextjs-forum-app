import { Text } from '@chakra-ui/react';
import { Color } from '@/constants/colors';

type Props = {
  big?: true;
  bold?: true;
  muted?: true;
  color?: Color;
  text: React.ReactNode;
};

export default function CustomText(props: Props) {
  const color = props.muted ? 'fg.muted' : props.color && `${props.color}.500`;

  const fontSize = props.big ? 'sm' : 'xs';

  const fontWeight = props.bold && 'bold';

  return (
    <Text color={color} fontSize={fontSize} fontWeight={fontWeight}>
      {props.text}
    </Text>
  );
}
