# Mike Hakmann Holmberg — portfolio

My portfolio of games, AR/VR tools and learning technology projects.

**Live site:** https://mikehakmannholmberg.onrender.com

## Stack

- [Astro](https://astro.build) static site, written in strict TypeScript
- Content collections: each project is a Markdown file validated by a schema, so a typo in a project breaks the build instead of the page
- Images are optimised at build time (responsive WebP, plus 1200×630 link-preview images per page)
- No client framework: a few small, progressively enhanced scripts (project filter, image viewer, click-to-load YouTube, mobile menu)
- Strict Content Security Policy with hashed scripts, plus security headers on Render
- Hosted on [Render](https://render.com) as a static site, configured in [`render.yaml`](render.yaml)

## Quality checks

| Command            | What it does                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| `npm run check`    | Type-checks Astro and TypeScript files                                                           |
| `npm run lint`     | ESLint and Prettier                                                                              |
| `npm test`         | Unit tests (Vitest) for filtering, ordering, YouTube URLs and SEO data                           |
| `npm run test:e2e` | Playwright end-to-end tests on desktop and mobile, including axe WCAG 2.2 AA scans of every page |
| `npm run verify`   | All of the above, in order                                                                       |

GitHub Actions runs the same checks on every push and pull request. Render builds and deploys `main`, and creates a preview site for each pull request.

## Working on it

```sh
nvm use          # Node 22
npm install
npm run dev      # http://localhost:4321
```

To run the end-to-end tests the first time, install a browser with `npx playwright install chromium` (or use an installed Chrome with `PW_CHANNEL=chrome npm run test:e2e`).

## Adding or editing a project

1. Put the images in `src/assets/projects/<slug>/`.
2. Create `src/content/projects/<slug>.md`. Copy an existing project as a starting point.
3. Fill in the front matter. The schema lives in [`src/content.config.ts`](src/content.config.ts):

```yaml
---
title: 'Divine Relics'
summary: 'One sentence, used on the card and as the page description.'
category: 'Games' # Games | XR / VR | Learning Tech | 3D Animation
order: 1 # position in the list
featured: false # true puts it in the home page hero
year: 2023
team: 'Team of 4'
tools: ['Unity', 'C#']
question: 'The question the project set out to answer.'
approach: 'How it was built.'
contribution: 'What I did myself.' # shown as "My contribution"
links:
  - label: 'Play on itch.io'
    url: 'https://example.itch.io/game'
media:
  - type: image
    src: ../../assets/projects/divine-relics/01-boss.jpg
    alt: 'Describe what the image shows.'
  - type: youtube
    id: 'z0s27ke_bso'
    title: 'Walkthrough video'
---
The longer project background, in Markdown.
```

Everything else (About, Experience, Skills, links, CV) is in [`src/data/profile.ts`](src/data/profile.ts). To add a CV, put the PDF in `public/cv.pdf` and set `cv: '/cv.pdf'`.

## Project structure

```
src/
  components/      UI components (header, hero, project grid, gallery, YouTube embed...)
  content/         Project Markdown files
  assets/          Images, optimised at build time
  data/profile.ts  About, experience, skills and contact details
  lib/             Pure TypeScript helpers (unit tested)
  pages/           Routes: home, /work/<slug>/, 404, robots.txt
tests/
  unit/            Vitest
  e2e/             Playwright + axe
```
