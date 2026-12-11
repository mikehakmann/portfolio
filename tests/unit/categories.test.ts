import { describe, expect, it } from 'vitest';
import { CATEGORIES, categoryKey } from '../../src/lib/categories';

describe('categoryKey', () => {
  it('turns labels into safe keys', () => {
    expect(categoryKey('XR / VR')).toBe('xr-vr');
    expect(categoryKey('Learning Tech')).toBe('learning-tech');
    expect(categoryKey('3D Animation')).toBe('3d-animation');
  });

  it('gives every category a unique key', () => {
    const keys = CATEGORIES.map(categoryKey);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
