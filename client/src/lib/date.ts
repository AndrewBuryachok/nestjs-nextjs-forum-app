const padStart = (value: number) => String(value).padStart(2, '0');

export const parseDate = (date: Date) =>
  `${padStart(date.getDate())}.${padStart(date.getMonth() + 1)}`;

export const parseTime = (date: Date) =>
  `${padStart(date.getHours())}:${padStart(date.getMinutes())}`;
