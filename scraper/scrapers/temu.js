import { chromium } from 'playwright';
import { sleep, normalizeProduct } from './base.js';
import { STORES, MAX_RESULTS_PER_QUERY } from '../config.js';
import { log } from '../utils/logger.js';

const store = STORES.temu;

// Temu requiere un navegador headless por su JS pesado
export async function scrapeTemu(query, minDiscount = 0) {
  const results = [];
  let browser = null;

  try {
    browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
    const context = await browser.newContext({
      locale: 'es-PE',
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    });
    const page = await context.newPage();

    // Interceptar respuestas de la API de búsqueda
    const apiData = [];
    page.on('response', async (response) => {
      const url = response.url();
      if (url.includes('/api/poppy/v1/search') || url.includes('goods/search')) {
        try {
          const json = await response.json();
          if (json?.result?.goods_list) apiData.push(...json.result.goods_list);
          if (json?.data?.result?.goods_list) apiData.push(...json.data.result.goods_list);
        } catch (_) {}
      }
    });

    const searchUrl = `${store.baseUrl}/pe/search_result.html?search_key=${encodeURIComponent(query)}&search_from=suggest_word`;
    await page.goto(searchUrl, { waitUntil: 'networkidle', timeout: 30000 });
    await sleep(2000);

    // Extraer desde API interceptada
    if (apiData.length > 0) {
      for (const item of apiData.slice(0, MAX_RESULTS_PER_QUERY)) {
        const price = (item.price_info?.price || 0) / 100;
        const originalPrice = (item.price_info?.original_price || item.price_info?.price || 0) / 100;
        const discount =
          originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

        if (minDiscount > 0 && discount < minDiscount) continue;

        results.push(
          normalizeProduct({
            store: store.name,
            name: item.goods_name || item.display_name || '',
            price,
            originalPrice,
            discount,
            url: `${store.baseUrl}/pe/${item.goods_id}-g-${item.goods_id}.html`,
            image: item.goods_thumbnail_url || item.goods_img_url || '',
          })
        );
      }
      log(`[Temu] "${query}" API → ${results.length} resultados`);
    } else {
      // Fallback: parsear DOM
      const items = await page.$$eval(
        '[class*="search-skus-item"], [data-goods-id], ._2HyWj',
        (els) =>
          els.slice(0, 30).map((el) => ({
            name: el.querySelector('[class*="name"], [class*="title"]')?.textContent?.trim() || '',
            price: el.querySelector('[class*="price-value"], [class*="selling"]')?.textContent?.trim() || '',
            orig: el.querySelector('[class*="original"], [class*="line-through"]')?.textContent?.trim() || '',
            url: el.querySelector('a')?.href || '',
            img: el.querySelector('img')?.src || '',
          }))
      );

      for (const item of items) {
        const price = parseFloat(item.price.replace(/[^\d.]/g, '')) || 0;
        const originalPrice = parseFloat(item.orig.replace(/[^\d.]/g, '')) || price;
        const discount =
          originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

        if (item.name && price > 0 && discount >= minDiscount) {
          results.push(
            normalizeProduct({
              store: store.name,
              name: item.name,
              price,
              originalPrice,
              discount,
              url: item.url,
              image: item.img,
            })
          );
        }
      }
      log(`[Temu] "${query}" DOM → ${results.length} resultados`);
    }
  } catch (err) {
    log(`[Temu] Error en "${query}": ${err.message}`, 'warn');
  } finally {
    if (browser) await browser.close();
  }

  await sleep(store.rateLimit);
  return results;
}
