const ID = /^[\w-]{11}$/;

/** Privacy-enhanced embed URL that starts playing once loaded (it only loads after a click). */
export function youtubeEmbedUrl(id: string): string {
  if (!ID.test(id)) throw new Error(`Invalid YouTube id: ${id}`);
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
}

export function youtubeThumbnailUrl(id: string): string {
  if (!ID.test(id)) throw new Error(`Invalid YouTube id: ${id}`);
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youtubeWatchUrl(id: string): string {
  if (!ID.test(id)) throw new Error(`Invalid YouTube id: ${id}`);
  return `https://www.youtube.com/watch?v=${id}`;
}
