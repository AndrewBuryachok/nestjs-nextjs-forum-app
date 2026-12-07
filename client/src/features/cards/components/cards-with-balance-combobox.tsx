import { BaseCardWithUserAndBalance } from '../types';
import NumberCombobox from '@/components/number-combobox';
import CurrencyText from '@/components/currency-text';
import CardsOption from './cards-option';

type Props = {
  data?: BaseCardWithUserAndBalance[];
  loading?: boolean;
  placeholder: string;
  value: number;
  setValue: (value: number) => void;
};

export default function CardsWithBalanceCombobox(props: Props) {
  return (
    <NumberCombobox
      data={props.data}
      loading={props.loading}
      empty='cards'
      placeholder={props.placeholder}
      start={(card) => <CurrencyText value={card.balance} />}
      value={props.value}
      setValue={props.setValue}
      itemToLabel={(card) => card.name}
      itemToValue={(card) => card.id}
      render={(card) => <CardsOption card={card} />}
    />
  );
}
