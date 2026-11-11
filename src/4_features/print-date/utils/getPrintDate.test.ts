import getPrintDate from '@features/print-date/utils/getPrintDate';
import { expect, test } from 'vitest';

test('print date', () => {
  const date = new Date('2026-10-22T11:30:00');

  expect(getPrintDate(date)).toEqual({
    time: '11:30 am',
    date: '22-Oct-2026',
  });
});
