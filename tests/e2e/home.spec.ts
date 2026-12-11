import { expect, test } from '@playwright/test';
import { projectSlugs } from './pages';

test('lists every project and filters by category', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#work li[data-category]');
  await expect(cards).toHaveCount(projectSlugs.length);

  await page.getByRole('button', { name: /^Games/ }).click();
  await expect(page.getByRole('button', { name: /^Games/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(cards.locator('visible=true')).toHaveCount(3);
  await expect(page.locator('[data-filter-status]')).toHaveText('3 projects');
  await expect(page).toHaveURL(/category=games/);

  await page.getByRole('button', { name: /^All/ }).click();
  await expect(cards.locator('visible=true')).toHaveCount(projectSlugs.length);
  await expect(page).not.toHaveURL(/category=/);
});

test('a shared filter link opens with the filter applied', async ({ page }) => {
  await page.goto('/?category=xr-vr#work');
  await expect(page.getByRole('button', { name: /^XR \/ VR/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.locator('#work li[data-category]:visible')).toHaveCount(3);
});

test('a project card opens its project page', async ({ page }) => {
  await page.goto('/');
  await page.locator('#work').getByRole('link', { name: 'Divine Relics' }).click();
  await expect(page).toHaveURL(/\/work\/divine-relics\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Divine Relics');
});

test('has GitHub, LinkedIn and email links', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href="https://github.com/mikehakmann"]').first()).toBeVisible();
  await expect(page.locator('a[href*="linkedin.com/in/"]').first()).toBeVisible();
  await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
});

test.describe('mobile menu', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('opens, moves focus in, and closes with Escape', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Menu' });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(
      page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Work' }),
    ).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
  });
});

test('every interactive target is at least 24px tall', async ({ page }) => {
  await page.goto('/');
  const small = await page.$$eval('a, button, summary', (els) =>
    els
      .filter((el) => {
        const r = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        // Inline links inside running text are exempt under WCAG 2.5.8.
        const inline = style.display === 'inline' && el.closest('p');
        return r.width > 0 && r.height > 0 && r.height < 24 && !inline;
      })
      .map((el) => el.outerHTML.slice(0, 80)),
  );
  expect(small).toEqual([]);
});
