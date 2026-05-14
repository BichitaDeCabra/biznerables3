import { load } from 'cheerio';
import { buildClient, sleep, normalizeProduct } from './base.js';
import { STORES, MAX_RESULTS_PER_QUERY } from '../config.js';
import { log } from '../utils/logger.js';

const store = STORES.plazavea;

const client = buildClient({
  Referer: store.baseUrl,
  Origin: store.baseUrl,
});

// Plaza Vea usa plataforma VTEX
export async function scrapePlazaVea(query, minDiscount = 0) {
  const results = [];
  try {
    // VTEX search API
    const params = {
      _query: query,
      _from: 0,
      _to: MAX_RESULTS_PER_QUERY - 1,
      O: 'OrderByScoreDESC',
    };

    const { data } = await client.get(
      `${store.baseUrl}/api/catalog_system/pub/products/search/${encodeURIComponent(query)}`,
      { params }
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

      const image = item.items?.[0]?.images?.[0]?.imageUrl || '';
      const slug = item.linkText || '';

      results.push(
        normalizeProduct({
          store: store.name,
          name: item.productName || '',
          price,
          originalPrice,
          discount,
          url: slug ? `${store.baseUrl}/${slug}/p` : '',
          image,
        })
      );
    }

    log(`[Plaza Vea] "${query}" → ${results.length} resultados`);
  } catch (err) {
    // Fallback: VTEX intelligent search
    try {
      const { data } = await client.get(
        `${store.baseUrl}/${encodeURIComponent(query)}?map=ft&_from=0&_to=${MAX_RESULTS_PER_QUERY - 1}`
      );
      const fallback = parsePlazaVeaHtml(data, minDiscount);
      results.push(...fallback);
      log(`[Plaza Vea] "${query}" HTML fallback → ${fallback.length} resultados`);
    } catch (htmlErr) {
      log(`[Plaza Vea] Error en "${query}": ${err.message}`, 'warn');
    }
  }

  await sleep(store.rateLimit);
  return results;
}

function parsePlazaVeaHtml(html, minDiscount) {
  const $ = load(html);
  const items = [];

  $('.product-item, [class*="ProductCard"], .vtex-product-summary').each((_, el) => {
    const name = $(el)
      .find('.product-name, [class*="productName"], [class*="ProductName"]')
      .first()
      .text()
      .trim();
    const priceText = $(el)
      .find('[class*="sellingPrice"], .price-best-price')
      .first()
      .text()
      .trim();
    const origText = $(el)
      .find('[class*="listPrice"], .price-list-price')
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
          store: STORES.plazavea.name,
          name,
          price,
          originalPrice,
          discount,
          url: url.startsWith('http') ? url : `${STORES.plazavea.baseUrl}${url}`,
          image,
        })
      );
    }
  });

  return items;
}
