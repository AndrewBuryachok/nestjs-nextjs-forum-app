import { BaseCardWithUser } from '../types';
import NumberCombobox from '@/components/number-combobox';
import CardsOption from './cards-option';

type Props = {
  data?: BaseCardWithUser[];
  loading?: boolean;
  placeholder: string;
  value: number;
  setValue: (value: number) => void;
};

export default function CardsCombobox(props: Props) {
  return (
    <NumberCombobox
      data={props.data}
      loading={props.loading}
      empty='cards'
      placeholder={props.placeholder}
      value={props.value}
      setValue={props.setValue}
      itemToLabel={(card) => card.name}
      itemToValue={(card) => card.id}
      render={(card) => <CardsOption card={card} />}
    />
  );
}
