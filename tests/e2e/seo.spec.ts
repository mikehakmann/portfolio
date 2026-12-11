import { expect, test } from '@playwright/test';
import { allPaths } from './pages';

for (const path of allPaths) {
  test(`${path} has complete metadata and no console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      // External YouTube thumbnails may be unreachable in CI; everything else must load.
      if (msg.type() === 'error' && !msg.location().url.includes('i.ytimg.com'))
        errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);

    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{20,}/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new RegExp(`${path}$`),
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /^https?:\/\/.+\.jpg$/,
    );
    await expect(page.locator('meta[http-equiv="content-security-policy"]')).toHaveCount(1);

    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(() => JSON.parse(jsonLd ?? '')).not.toThrow();

    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
  });
}

test('og:image files exist', async ({ page, request }) => {
  await page.goto('/');
  const og = await page.locator('meta[property="og:image"]').getAttribute('content');
  const res = await request.get(new URL(og ?? '').pathname);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/jpeg');
});

test('unknown pages show the 404 page', async ({ page }) => {
  const res = await page.goto('/does-not-exist/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/doesn’t exist/);
});

test('robots.txt and sitemap are served', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toContain('Sitemap:');
  const sitemap = await request.get('/sitemap-0.xml');
  const xml = await sitemap.text();
  for (const path of allPaths) expect(xml).toContain(`${path}</loc>`);
});
