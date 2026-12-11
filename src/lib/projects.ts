/** Pure helpers for ordering and navigating projects. Kept free of Astro imports so they unit-test easily. */

export interface Ordered {
  id: string;
  data: { order: number; title: string };
}

export function sortProjects<T extends Ordered>(projects: readonly T[]): T[] {
  return [...projects].sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

/** The project after `id` in display order, wrapping round to the first. */
export function nextProject<T extends Ordered>(projects: readonly T[], id: string): T {
  const sorted = sortProjects(projects);
  const index = sorted.findIndex((p) => p.id === id);
  if (index === -1) throw new Error(`Unknown project: ${id}`);
  const next = sorted[(index + 1) % sorted.length];
  if (!next) throw new Error('No projects');
  return next;
}

/** Counts projects per category, in the order categories are given. */
export function countByCategory<C extends string>(
  projects: readonly { data: { category: C } }[],
  categories: readonly C[],
): Map<C, number> {
  const counts = new Map<C, number>(categories.map((c) => [c, 0]));
  for (const p of projects) counts.set(p.data.category, (counts.get(p.data.category) ?? 0) + 1);
  return counts;
}
