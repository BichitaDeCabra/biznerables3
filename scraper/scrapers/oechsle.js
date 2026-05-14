import { load } from 'cheerio';
import { buildClient, sleep, normalizeProduct } from './base.js';
import { STORES, MAX_RESULTS_PER_QUERY } from '../config.js';
import { log } from '../utils/logger.js';

const store = STORES.oechsle;

const client = buildClient({
  Referer: store.baseUrl,
  Origin: store.baseUrl,
});

// Oechsle también usa plataforma VTEX (InRetail group)
export async function scrapeOechsle(query, minDiscount = 0) {
  const results = [];
  try {
    // VTEX catalog search
    const { data } = await client.get(
      `${store.baseUrl}/api/catalog_system/pub/products/search/${encodeURIComponent(query)}`,
      {
        params: {
          _from: 0,
          _to: MAX_RESULTS_PER_QUERY - 1,
          O: 'OrderByScoreDESC',
        },
      }
    );

    const items = Array.isArray(data) ? data : [];

    for (const item of items) {
      const seller = item.items?.[0]?.sellers?.[0];
      const commPrice = seller?.commertialOffer;
      const price = commPrice?.Price || 0;
      const originalPrice = commPrice?.ListPrice || price;
      const discount =
        originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

      if (minDiscount > 0 && discount < minDiscount) continue;

      results.push(
        normalizeProduct({
          store: store.name,
          name: item.productName || '',
          price,
          originalPrice,
          discount,
          url: item.linkText ? `${store.baseUrl}/${item.linkText}/p` : '',
          image: item.items?.[0]?.images?.[0]?.imageUrl || '',
        })
      );
    }

    log(`[Oechsle] "${query}" → ${results.length} resultados`);
  } catch (err) {
    try {
      // Fallback: VTEX intelligent search endpoint
      const { data: html } = await client.get(
        `${store.baseUrl}/${encodeURIComponent(query)}?map=ft`
      );
      const fallback = parseOechsleHtml(html, minDiscount);
      results.push(...fallback);
      log(`[Oechsle] "${query}" HTML fallback → ${fallback.length} resultados`);
    } catch (htmlErr) {
      log(`[Oechsle] Error en "${query}": ${err.message}`, 'warn');
    }
  }

  await sleep(store.rateLimit);
  return results;
}

function parseOechsleHtml(html, minDiscount) {
  const $ = load(html);
  const items = [];

  $('[class*="productSummary"], .product-summary, .shelf-item').each((_, el) => {
    const name = $(el)
      .find('[class*="productBrand"], [class*="productName"], .product-name')
      .first()
      .text()
      .trim();
    const priceText = $(el)
      .find('[class*="sellingPrice"], [class*="selling-price"]')
      .first()
      .text()
      .trim();
    const origText = $(el)
      .find('[class*="listPrice"], [class*="list-price"]')
      .first()
      .text()
      .trim();
    const url = $(el).find('a').first().attr('href') || '';
    const image = $(el).find('img').first().attr('src') || '';

    const price = parseFloat(priceText.replace(/[^\d.]/g, '')) || 0;
    const originalPrice = parseFloat(origText.replace(/[^\d.]/g, '')) || price;
    const discount =
      originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

    if (name && price > 0 && discount >= minDiscount) {
      items.push(
        normalizeProduct({
          store: STORES.oechsle.name,
          name,
          price,
          originalPrice,
          discount,
          url: url.startsWith('http') ? url : `${STORES.oechsle.baseUrl}${url}`,
          image,
        })
      );
    }
  });

  return items;
}
