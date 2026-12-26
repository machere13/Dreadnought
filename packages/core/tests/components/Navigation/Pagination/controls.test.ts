import { it, expect } from 'vitest';
import { parsePaginationPage, getPaginationSizes } from '../../../../src/index.ts';
it('accepts positive safe page numbers only', () => {
  expect(parsePaginationPage(' 003 ')).toBe(3);
  for (const value of ['', '0', '-1', '1.2', '2e1', '9007199254740992', '0xf'])
    expect(parsePaginationPage(value)).toBeUndefined();
});
it('keeps the active size and rejects invalid choices', () => {
  expect(getPaginationSizes(15, [20, 10, 10])).toEqual([10, 15, 20]);
  expect(getPaginationSizes(10)).toEqual([10, 20, 50, 100]);
  for (const n of [0, -1, 0.5, NaN, Infinity])
    expect(() => getPaginationSizes(1, [n])).toThrow(RangeError);
});
