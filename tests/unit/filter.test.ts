import { describe, expect, it } from 'vitest';
import { ALL, matches, readFilter, resultLabel, writeFilter } from '../../src/lib/filter';

const allowed = ['games', 'xr-vr'];

describe('readFilter', () => {
  it('reads an allowed category from the query string', () => {
    expect(readFilter('?category=games', allowed)).toBe('games');
  });
  it('falls back to all for missing or unknown values', () => {
    expect(readFilter('', allowed)).toBe(ALL);
    expect(readFilter('?category=<script>', allowed)).toBe(ALL);
  });
});

describe('writeFilter', () => {
  it('sets and clears the category parameter', () => {
    const set = writeFilter('https://example.com/?x=1#work', 'xr-vr');
    expect(set).toBe('https://example.com/?x=1&category=xr-vr#work');
    expect(writeFilter(set, ALL)).toBe('https://example.com/?x=1#work');
  });
});

describe('matches', () => {
  it('shows everything for all, and only the category otherwise', () => {
    expect(matches('games', ALL)).toBe(true);
    expect(matches('games', 'games')).toBe(true);
    expect(matches('games', 'xr-vr')).toBe(false);
  });
});

describe('resultLabel', () => {
  it('pluralises', () => {
    expect(resultLabel(1)).toBe('1 project');
    expect(resultLabel(0)).toBe('0 projects');
    expect(resultLabel(10)).toBe('10 projects');
  });
});
