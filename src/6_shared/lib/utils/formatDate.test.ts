import formatDate from '@shared/lib/utils/formatDate';
import { expect, test } from 'vitest';

const testValue = '1947-04-07T21:00:00.000Z';

test('formatDate', () => {
  expect(formatDate(testValue)).toBe('Apr 8, 1947');
});
