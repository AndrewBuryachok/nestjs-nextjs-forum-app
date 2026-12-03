import { BasePlace } from '../types';
import CustomText from '@/components/custom-text';
import { placeColor } from '@/lib/place';

type Props = {
  place: BasePlace;
};

export default function PlaceText(props: Props) {
  const color = placeColor(props.place.x, props.place.y);

  const text = `${props.place.x} ${props.place.y}`;

  return (
    <div>
      <CustomText bold text={props.place.name} />
      <CustomText color={color} text={text} />
    </div>
  );
}
