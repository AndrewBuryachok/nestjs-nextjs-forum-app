import { Text } from '@chakra-ui/react';

type Props = {
  bold?: true;
  muted?: true;
  text: React.ReactNode;
};

export default function CustomText(props: Props) {
  const color = props.muted && 'fg.muted';

  const fontWeight = props.bold && 'bold';

  return (
    <Text color={color} fontSize='xs' fontWeight={fontWeight}>
      {props.text}
    </Text>
  );
}
