import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { sortProjects } from './projects';

export type Project = CollectionEntry<'projects'>;
export type Media = Project['data']['media'][number];

export async function getProjects(): Promise<Project[]> {
  return sortProjects(await getCollection('projects'));
}

/** The first still image of a project, used for cards and link previews. */
export function coverOf(project: Project): { src: ImageMetadata; alt: string } {
  for (const media of project.data.media) {
    if (media.type === 'image') return { src: media.src, alt: media.alt };
    if (media.type === 'video') return { src: media.poster, alt: media.title };
  }
  throw new Error(`Project ${project.id} has no image to use as a cover`);
}

export function isImage(media: Media): media is Extract<Media, { type: 'image' }> {
  return media.type === 'image';
}
