import { describe, expect, it } from 'vitest';
import { countByCategory, nextProject, sortProjects } from '../../src/lib/projects';

const p = (id: string, order: number, category = 'Games') => ({
  id,
  data: { order, title: id, category },
});

describe('sortProjects', () => {
  it('sorts by order, then title, without mutating input', () => {
    const input = [p('c', 2), p('b', 1), p('a', 2)];
    expect(sortProjects(input).map((x) => x.id)).toEqual(['b', 'a', 'c']);
    expect(input.map((x) => x.id)).toEqual(['c', 'b', 'a']);
  });
});

describe('nextProject', () => {
  const list = [p('one', 1), p('two', 2), p('three', 3)];
  it('returns the following project', () => {
    expect(nextProject(list, 'one').id).toBe('two');
  });
  it('wraps around at the end', () => {
    expect(nextProject(list, 'three').id).toBe('one');
  });
  it('throws for an unknown id', () => {
    expect(() => nextProject(list, 'nope')).toThrow(/Unknown project/);
  });
});

describe('countByCategory', () => {
  it('counts projects and keeps empty categories', () => {
    const counts = countByCategory([p('a', 1, 'Games'), p('b', 2, 'Games')], ['Games', 'XR / VR']);
    expect([...counts]).toEqual([
      ['Games', 2],
      ['XR / VR', 0],
    ]);
  });
});
