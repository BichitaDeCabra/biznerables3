import { load } from 'cheerio';
import { buildClient, sleep, normalizeProduct } from './base.js';
import { STORES, MAX_RESULTS_PER_QUERY } from '../config.js';
import { log } from '../utils/logger.js';

const store = STORES.ripley;

const client = buildClient({
  Referer: store.baseUrl,
  Origin: store.baseUrl,
});

export async function scrapeRipley(query, minDiscount = 0) {
  const results = [];
  try {
    // Ripley expone su catálogo via API REST
    const params = {
      q: query,
      page: 1,
      pageSize: MAX_RESULTS_PER_QUERY,
      ...(minDiscount > 0 ? { minDiscount } : {}),
    };

    const { data } = await client.get(`${store.baseUrl}/api/listing`, { params });

    const items = data?.results || data?.products || data?.items || [];
    for (const item of items) {
      const price = parseFloat(item.prices?.normalPrice || item.price || 0);
      const originalPrice = parseFloat(
        item.prices?.originalPrice || item.prices?.normalPrice || price
      );
      const discount = item.prices?.discount || 0;

      if (minDiscount > 0 && discount < minDiscount) continue;

      results.push(
        normalizeProduct({
          store: store.name,
          name: item.displayName || item.name,
          price,
          originalPrice,
          discount,
          url: `${store.baseUrl}${item.slug || item.url || ''}`,
          image: item.images?.[0]?.url || item.thumbnail || '',
        })
      );
    }
    log(`[Ripley] "${query}" → ${results.length} resultados`);
  } catch (err) {
    // Si la API falla intenta vía HTML
    try {
      const { data: html } = await client.get(`${store.baseUrl}/search/${encodeURIComponent(query)}`);
      const fallbackItems = parseRipleyHtml(html, minDiscount);
      results.push(...fallbackItems);
      log(`[Ripley] "${query}" HTML fallback → ${fallbackItems.length} resultados`);
    } catch (htmlErr) {
      log(`[Ripley] Error en "${query}": ${err.message}`, 'warn');
    }
  }

  await sleep(store.rateLimit);
  return results;
}

function parseRipleyHtml(html, minDiscount) {
  const $ = load(html);
  const items = [];

  $('[data-product-id], .catalog-product-item').each((_, el) => {
    const name = $(el).find('.product-name, [class*="ProductTitle"]').first().text().trim();
    const priceText = $(el).find('.price-normal, [class*="price"]').first().text().trim();
    const origText = $(el).find('.price-before, .price-original').first().text().trim();
    const url = $(el).find('a').first().attr('href') || '';
    const image = $(el).find('img').first().attr('src') || '';

    const price = parseFloat(priceText.replace(/[^\d.]/g, '')) || 0;
    const originalPrice = parseFloat(origText.replace(/[^\d.]/g, '')) || price;
    const discount =
      originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

    if (name && price > 0 && discount >= minDiscount) {
      items.push(
        normalizeProduct({
          store: STORES.ripley.name,
          name,
          price,
          originalPrice,
          discount,
          url: url.startsWith('http') ? url : `${STORES.ripley.baseUrl}${url}`,
          image,
        })
      );
    }
  });

  return items;
}
