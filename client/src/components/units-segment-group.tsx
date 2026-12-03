import { useTranslations } from 'next-intl';
import { SegmentGroup } from '@chakra-ui/react';
import { Unit } from '@/constants/units';

type Props = {
  value: Unit;
  setValue: (unit: Unit) => void;
};

export default function UnitsSegmentGroup(props: Props) {
  const t = useTranslations();

  const units = Object.values(Unit);

  const items = units.map((value) => ({ label: t(`units.${value}`), value }));

  return (
    <SegmentGroup.Root
      value={props.value}
      onValueChange={(e) => props.setValue(e.value! as Unit)}
      w='full'
    >
      <SegmentGroup.Indicator />
      <SegmentGroup.Items items={items} w='full' />
    </SegmentGroup.Root>
  );
}
