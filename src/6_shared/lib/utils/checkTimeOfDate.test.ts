import { test, expect } from 'vitest';
import checkTimeOfDay from './checkTimeOfDay';

test.each([
  [6, 'Good Morning!'],
  [11, 'Good Morning!'],

  [12, 'Good Afternoon!'],
  [17, 'Good Afternoon!'],

  [18, 'Good Evening!'],
  [21, 'Good Evening!'],

  [22, 'Good Night!'],
  [23, 'Good Night!'],
  [0, 'Good Night!'],
  [5, 'Good Night!'],
])('checkTimeOfDay(%i) return "%s"', (hour, expected) => {
  expect(checkTimeOfDay(hour)).toBe(expected);
});
