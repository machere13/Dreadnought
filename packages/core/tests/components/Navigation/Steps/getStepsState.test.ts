import { expect, it } from 'vitest';
import { getStepsState } from '../../../../src/index.ts';

it('marks progress independently from step availability', () => {
  const items = [{ disabled: true }, {}, {}];
  expect(getStepsState({ items, current: 2 })).toEqual([
    { number: 1, status: 'complete', canActivate: false },
    { number: 2, status: 'current', canActivate: false },
    { number: 3, status: 'pending', canActivate: true },
  ]);
});

it('bounds the current step and supports an empty list', () => {
  expect(getStepsState({ items: [{}], current: 5 })[0].status).toBe('current');
  expect(getStepsState({ items: [{}], current: NaN })[0].status).toBe('current');
  expect(getStepsState({ items: [], current: 1 })).toEqual([]);
});
