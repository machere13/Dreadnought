import { expect, it } from 'vitest';
import * as core from '../../src/index.ts';

it('clamps size while reserving the second panel', () => {
  expect(core.getResizeState(700, { available: 592, minSize: 80, minSecondarySize: 80 })).toEqual({
    size: 512,
    min: 80,
    max: 512,
  });
  expect(core.getResizeState(-10, { available: 592, minSize: 80, maxSize: 400 })).toEqual({
    size: 80,
    min: 80,
    max: 400,
  });
});

it('handles undersized and zero containers without negative geometry', () => {
  expect(core.getResizeState(240, { available: 92, minSize: 80, minSecondarySize: 80 })).toEqual({
    size: 12,
    min: 12,
    max: 12,
  });
  expect(core.getResizeState(240, { available: 0 })).toEqual({ size: 0, min: 0, max: 0 });
  expect(core.getResizeState(2.25, { available: 10, minSize: 0.5 })).toEqual({
    size: 2.25,
    min: 0.5,
    max: 10,
  });
});

it('rejects invalid geometry and contradictory configuration', () => {
  expect(() => core.getResizeState(NaN, { available: 10 })).toThrow();
  for (const options of [
    { available: -1 },
    { available: Infinity },
    { available: 10, minSize: -1 },
    { available: 10, maxSize: 3, minSize: 4 },
    { available: 10, minSecondarySize: -1 },
  ]) {
    expect(() => core.getResizeState(1, options)).toThrow();
  }
});
