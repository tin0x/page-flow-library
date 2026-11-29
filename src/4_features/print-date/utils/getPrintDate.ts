import type { PrintDateState } from '@features/print-date/types';

const getPrintDate = (now: Date): PrintDateState => {
  const time = Intl.DateTimeFormat('en-GB', {
    timeStyle: 'short',
    hour12: true,
  }).format(now);

  const date = Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
    .format(now)
    .replace(/\s/g, '-');

  return { time, date };
};

export default getPrintDate;
