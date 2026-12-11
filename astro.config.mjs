// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public URL of the site. Render sets RENDER_EXTERNAL_URL during builds,
// so previews and the production service each get correct canonical links.
const site =
  process.env.SITE_URL ??
  process.env.RENDER_EXTERNAL_URL ??
  'https://mikehakmannholmberg.onrender.com';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: {
    responsiveStyles: true,
  },
  build: {
    format: 'directory',
  },
  security: {
    // Emits a strict Content-Security-Policy <meta> with hashes for Astro's own scripts and styles.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://i.ytimg.com",
        "media-src 'self'",
        "font-src 'self'",
        'frame-src https://www.youtube-nocookie.com',
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
    },
  },
});
