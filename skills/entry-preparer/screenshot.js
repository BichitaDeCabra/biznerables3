import { mkdirSync } from 'fs';
import { join } from 'path';

/**
 * Capture a screenshot of a URL using Playwright.
 * Returns { path, alt } on success, null on failure or if Playwright is not installed.
 *
 * This is intentionally optional — the skill degrades gracefully without a browser.
 */
export async function screenshot(url, slug, outputDir) {
  let chromium;
  try {
    ({ chromium } = await import('playwright'));
  } catch {
    console.log('  Playwright not installed — skipping screenshot.');
    console.log('  To enable: npm install playwright && npx playwright install chromium');
    return null;
  }

  mkdirSync(outputDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30_000 });
    await page.waitForTimeout(1200);

    const path = join(outputDir, `${slug}.png`);
    await page.screenshot({ path, fullPage: false });
    return { path, alt: slug.replace(/-/g, ' ') };
  } catch (err) {
    console.warn(`  Screenshot failed: ${err.message}`);
    return null;
  } finally {
    await browser.close();
  }
}
