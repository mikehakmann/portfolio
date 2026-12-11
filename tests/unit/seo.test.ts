import { describe, expect, it } from 'vitest';
import { profile } from '../../src/data/profile';
import { personJsonLd, projectJsonLd, serializeJsonLd } from '../../src/lib/seo';

describe('structured data', () => {
  it('describes Mike as a Person with his public profiles', () => {
    const data = personJsonLd(profile, 'https://example.com/');
    expect(data['@type']).toBe('Person');
    expect(data.sameAs).toContain('https://github.com/mikehakmann');
  });

  it('only includes a year when there is one', () => {
    const base = {
      title: 'T',
      summary: 'S',
      url: 'u',
      image: 'i',
      authorName: 'A',
      siteUrl: 's',
    };
    expect(projectJsonLd(base)).not.toHaveProperty('dateCreated');
    expect(projectJsonLd({ ...base, year: 2023 }).dateCreated).toBe('2023');
  });

  it('cannot break out of the script element', () => {
    expect(serializeJsonLd({ a: '</script><script>' })).not.toContain('</script>');
  });
});
