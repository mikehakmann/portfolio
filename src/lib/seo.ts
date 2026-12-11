import type { Profile } from '../data/profile';

/** schema.org Person for the home page. */
export function personJsonLd(profile: Profile, siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    jobTitle: profile.headline,
    address: { '@type': 'PostalAddress', addressCountry: 'DK' },
    knowsAbout: profile.skills.flatMap((s) => s.items),
    sameAs: profile.links.map((l) => l.url),
  };
}

/** schema.org CreativeWork for a project page. */
export function projectJsonLd(input: {
  title: string;
  summary: string;
  url: string;
  image: string;
  year?: number | undefined;
  authorName: string;
  siteUrl: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: input.title,
    description: input.summary,
    url: input.url,
    image: input.image,
    ...(input.year ? { dateCreated: String(input.year) } : {}),
    author: { '@type': 'Person', name: input.authorName, url: input.siteUrl },
  };
}

/** Escapes JSON for safe embedding inside a <script> element. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
