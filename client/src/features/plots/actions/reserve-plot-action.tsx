import { LuCalendarDays } from 'react-icons/lu';
import { Plot } from '../types';
import ReservePlotForm from '../forms/reserve-plot-form';

export const reservePlotFactory = (plot: Plot, isAll: boolean) => ({
  button: true,
  green: true,
  disabled: !!plot.rent,
  action: 'reserve',
  dialog: 'plot',
  icon: <LuCalendarDays />,
  body: <ReservePlotForm plot={plot} isAll={isAll} />,
});

export const reserveMyPlotAction = (plot: Plot) =>
  reservePlotFactory(plot, false);

export const reserveUserPlotAction = (plot: Plot) =>
  reservePlotFactory(plot, true);
