import { expect, it } from 'vitest';
import { getStatisticState } from '../../../../src/index.ts';

it('formats currency and a signed percentage with the same locale', () => {
  const state = getStatisticState({
    value: 1234.5,
    locale: 'en-US',
    formatOptions: { style: 'currency', currency: 'USD' },
    change: { value: 0.125, formatOptions: { style: 'percent', maximumFractionDigits: 1 } },
  });
  expect(state).toEqual({ value: '$1,234.50', change: { text: '+12.5%', direction: 'up' } });
});

it('treats zero as a value and suppresses a change when either number is missing', () => {
  expect(getStatisticState({ value: 0, change: { value: -0 } })).toEqual({
    value: '0',
    change: { text: '0', direction: 'flat' },
  });
  expect(getStatisticState({ value: NaN, change: { value: 7 } })).toEqual({
    value: null,
    change: null,
  });
  expect(getStatisticState({ value: null, change: { value: 7 } })).toEqual({
    value: null,
    change: null,
  });
  expect(getStatisticState({ value: 5, change: { value: Infinity } })).toEqual({
    value: '5',
    change: null,
  });
});
