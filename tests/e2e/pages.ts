import { readdirSync } from 'node:fs';

/** Every page the site builds, so tests cover new projects automatically. */
export const projectSlugs = readdirSync('src/content/projects')
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.replace(/\.md$/, ''));

export const allPaths = ['/', ...projectSlugs.map((s) => `/work/${s}/`)];
