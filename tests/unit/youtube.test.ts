import { describe, expect, it } from 'vitest';
import { youtubeEmbedUrl, youtubeThumbnailUrl, youtubeWatchUrl } from '../../src/lib/youtube';

describe('youtube urls', () => {
  it('builds privacy-enhanced embed urls', () => {
    expect(youtubeEmbedUrl('z0s27ke_bso')).toBe(
      'https://www.youtube-nocookie.com/embed/z0s27ke_bso?autoplay=1&rel=0',
    );
  });
  it('builds thumbnail and watch urls', () => {
    expect(youtubeThumbnailUrl('z0s27ke_bso')).toContain('/vi/z0s27ke_bso/');
    expect(youtubeWatchUrl('z0s27ke_bso')).toBe('https://www.youtube.com/watch?v=z0s27ke_bso');
  });
  it('rejects malformed ids', () => {
    expect(() => youtubeEmbedUrl('bad"id')).toThrow();
  });
});
