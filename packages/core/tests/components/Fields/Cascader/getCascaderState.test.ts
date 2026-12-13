import { expect, it } from 'vitest';
import { getCascaderState } from '../../../../src/index.ts';
const options = [
  { value: 'a', label: 'A', children: [{ value: 'x', label: 'AX' }] },
  { value: 'b', label: 'B', children: [{ value: 'x', label: 'BX' }] },
  { value: 'c', label: 'C', disabled: true, children: [{ value: 'y', label: 'CY' }] },
];
it('resolves keys within each branch and exposes the next column', () => {
  const draft = getCascaderState(options, ['a']);
  expect(draft.complete).toBe(false);
  expect(draft.columns[1]).toBe(options[0].children);
  const result = getCascaderState(options, ['b', 'x']);
  expect(result.complete).toBe(true);
  expect(result.path.map((item) => item.label)).toEqual(['B', 'BX']);
});
it('rejects duplicate siblings and never accepts missing, disabled or oversized paths', () => {
  expect(() => getCascaderState([options[0], options[0]])).toThrow(RangeError);
  for (const path of [[], ['c', 'y'], ['a', 'missing'], ['a', 'x', 'y']])
    expect(getCascaderState(options, path).complete).toBe(false);
  expect(getCascaderState([], []).columns).toEqual([[]]);
});
