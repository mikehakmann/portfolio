import { expect, test } from '@playwright/test';

test('gallery opens in a viewer that keyboard users can drive', async ({ page }) => {
  await page.goto('/work/biotech-bloom/');
  const first = page.getByRole('link', { name: /View image 1 of 6/ });
  await first.click();

  const viewer = page.getByRole('dialog');
  await expect(viewer).toBeVisible();
  await expect(viewer.getByText('1 / 6')).toBeVisible();

  await page.keyboard.press('ArrowRight');
  await expect(viewer.getByText('2 / 6')).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(viewer.getByText('6 / 6')).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(first).toBeFocused();
});

test('YouTube only loads after pressing play', async ({ page }) => {
  await page.goto('/work/ar-robot-deployment/');
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.getByRole('link', { name: /Play video/ }).click();
  await expect(page.locator('iframe[src*="youtube-nocookie.com/embed/z0s27ke_bso"]')).toHaveCount(
    1,
  );
});

test('shows My contribution only where it is known', async ({ page }) => {
  await page.goto('/work/divine-relics/');
  await expect(page.getByRole('heading', { name: 'My contribution' })).toBeVisible();
  await page.goto('/work/chronology/');
  await expect(page.getByRole('heading', { name: 'My contribution' })).toHaveCount(0);
});

test('next project link wraps around to the first project', async ({ page }) => {
  await page.goto('/work/wall-e-animation/');
  await page.getByRole('navigation', { name: 'Next project' }).getByRole('link').click();
  await expect(page).toHaveURL(/\/work\/divine-relics\/$/);
});

test('Wall-E animation has a playable video with a poster', async ({ page }) => {
  await page.goto('/work/wall-e-animation/');
  const video = page.locator('video');
  await expect(video).toHaveAttribute('poster', /\.webp$/);
  const src = await video.locator('source').getAttribute('src');
  const res = await page.request.head(src ?? '');
  expect(res.status()).toBe(200);
});
