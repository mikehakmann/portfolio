/**
 * Project filter state, kept separate from the DOM so it can be unit-tested.
 * The filter is stored in the URL hash-free query (?category=games) so it can be shared.
 */
export const ALL = 'all';

export function readFilter(search: string, allowed: readonly string[]): string {
  const value = new URLSearchParams(search).get('category');
  return value && allowed.includes(value) ? value : ALL;
}

export function writeFilter(href: string, value: string): string {
  const url = new URL(href);
  if (value === ALL) url.searchParams.delete('category');
  else url.searchParams.set('category', value);
  return url.toString();
}

export function matches(itemCategory: string, filter: string): boolean {
  return filter === ALL || itemCategory === filter;
}

export function resultLabel(count: number): string {
  return count === 1 ? '1 project' : `${count} projects`;
}
