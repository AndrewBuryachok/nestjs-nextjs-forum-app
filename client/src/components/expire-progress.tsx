import CustomProgress from './custom-progress';
import MomentText from './moment-text';
import DateText from './date-text';
import { Color } from '@/constants/colors';

type Props = {
  date: string;
};

export default function ExpireProgress(props: Props) {
  const now = new Date();
  const date = new Date(props.date);
  const minus7Days = new Date(props.date);
  minus7Days.setDate(minus7Days.getDate() - 7);
  const minus3Days = new Date(props.date);
  minus3Days.setDate(minus3Days.getDate() - 3);

  return (
    <CustomProgress
      color={
        date < now ? Color.RED : minus3Days < now ? Color.YELLOW : undefined
      }
      value={now.getTime()}
      min={minus7Days.getTime()}
      max={date.getTime()}
      label1={<MomentText date={props.date} />}
      label2={<DateText date={props.date} />}
    />
  );
}
