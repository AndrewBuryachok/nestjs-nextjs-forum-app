import { Square } from '@chakra-ui/react';

type Props = {
  children: React.ReactNode;
};

export default function SquareIcon(props: Props) {
  return (
    <Square bg='bg.muted' borderRadius='sm' size='8'>
      {props.children}
    </Square>
  );
}
