import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Navigate to a URL and capture two screenshots:
 *   - above-fold (1440x900 viewport)
 *   - full-page scroll
 * Returns array of { path, label } objects.
 */
export async function capture(url, featureSlug) {
  const outDir = join(__dirname, 'output', 'screenshots');
  mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  const page = await context.newPage();
  const results = [];

  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30_000 });

    // Give dynamic content a moment to settle
    await page.waitForTimeout(1500);

    const aboveFold = join(outDir, `${featureSlug}-viewport.png`);
    await page.screenshot({ path: aboveFold, fullPage: false });
    results.push({ path: aboveFold, label: 'viewport' });

    const fullPage = join(outDir, `${featureSlug}-full.png`);
    await page.screenshot({ path: fullPage, fullPage: true });
    results.push({ path: fullPage, label: 'full-page' });
  } finally {
    await browser.close();
  }

  return results;
}
