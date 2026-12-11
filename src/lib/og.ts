import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/** Crops any image to a 1200x630 JPEG for link previews (LinkedIn, Slack, etc.). */
export async function ogImageFor(src: ImageMetadata): Promise<string> {
  const image = await getImage({
    src,
    width: 1200,
    height: 630,
    fit: 'cover',
    position: 'center',
    format: 'jpg',
    quality: 82,
  });
  return image.src;
}
