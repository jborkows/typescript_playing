import { describe, it, expect } from 'vitest';
import { distance, identity, type Point } from './index.js';

describe('type playground', () => {
  it('calculates distance between two points', () => {
    const a: Point = { x: 0, y: 0 };
    const b: Point = { x: 3, y: 4 };
    expect(distance(a, b)).toBe(5);
  });

  it('returns the same value via identity', () => {
    const value = { foo: 'bar', count: 42 };
    expect(identity(value)).toBe(value);
  });
});
