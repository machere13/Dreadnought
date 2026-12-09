import { expect, it } from 'vitest';
import { getTimelineItems } from '../../../../src/index.ts';

it('reverses a readonly collection without mutating it', () => {
  const items = Object.freeze(['created', 'paid', 'sent']);
  expect(getTimelineItems({ items })).toEqual(['created', 'paid', 'sent']);
  expect(getTimelineItems({ items, reverse: true })).toEqual(['sent', 'paid', 'created']);
  expect(items).toEqual(['created', 'paid', 'sent']);
  expect(getTimelineItems({ items: [], reverse: true })).toEqual([]);
});
