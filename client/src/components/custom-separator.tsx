import { HStack, Separator } from '@chakra-ui/react';
import CustomText from './custom-text';

type Props = {
  text: string;
};

export default function CustomSeparator(props: Props) {
  return (
    <HStack>
      <Separator flex='1' />
      <CustomText muted text={props.text} />
      <Separator flex='1' />
    </HStack>
  );
}
