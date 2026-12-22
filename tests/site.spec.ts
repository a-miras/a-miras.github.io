import { expect, test } from '@playwright/test';

const pages = ['/', '/projects/desktop-widgets/', '/projects/kalshi-trading-bot/', '/projects/nestor/', '/404.html'];

for (const path of pages) {
  test(`${path} loads cleanly and fits the screen`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    await page.goto(path);
    await expect(page.locator('h1')).toBeVisible();
    for (const image of await page.locator('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
    }
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(extra).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test('every link inside the site goes somewhere', async ({ page, request }) => {
  await page.goto('/');
  const links = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((a) => a.map((x) => x.getAttribute('href')!));
  for (const link of new Set(links)) {
    const [path, anchor] = link.split('#');
    if (path && path !== '/') expect((await request.get(path)).status(), link).toBe(200);
    if (anchor) await expect(page.locator(`#${anchor}`), link).toHaveCount(1);
  }
});

test('the resume downloads as a PDF', async ({ page, request }) => {
  await page.goto('/');
  const button = page.getByRole('link', { name: 'Resume' }).first();
  await expect(button).toBeInViewport();
  const file = await request.get((await button.getAttribute('href'))!);
  expect((await file.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('the first screen has the name, resume and widgets in place', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toBeInViewport({ ratio: 1 });
  const header = (await page.locator('header').boundingBox())!;
  for (const widget of await page.locator('.w').all()) {
    const box = (await widget.boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(header.y + header.height + 5);
    if (page.viewportSize()!.width > 900) expect(box.x).toBeGreaterThan(page.viewportSize()!.width / 2);
  }
});

test('the email links work', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveCount(2);
});

test('the Nestor demo plays', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Play the Nestor demo' }).click();
  await expect(page.getByText('Listening...')).toBeVisible();
  await expect(page.getByText('Saved as a post, with your stops pinned')).toBeVisible();
});

test('widgets drag on a laptop and stay put on a phone', async ({ page }) => {
  await page.goto('/');
  const widget = page.locator('.w-clock');
  await widget.scrollIntoViewIfNeeded();
  const before = (await widget.boundingBox())!;
  await page.mouse.move(before.x + 60, before.y + 60);
  await page.mouse.down();
  await page.mouse.move(before.x - 60, before.y + 80, { steps: 5 });
  await page.mouse.up();
  const after = (await widget.boundingBox())!;
  const wide = page.viewportSize()!.width > 900;
  expect(Math.round(after.x - before.x)).toBe(wide ? -120 : 0);
});
