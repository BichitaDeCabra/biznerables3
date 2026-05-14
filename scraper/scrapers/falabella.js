import { load } from 'cheerio';
import { buildClient, sleep, normalizeProduct } from './base.js';
import { STORES, MAX_RESULTS_PER_QUERY } from '../config.js';
import { log } from '../utils/logger.js';

const store = STORES.falabella;

const client = buildClient({
  Referer: store.baseUrl,
  Origin: store.baseUrl,
  'X-Requested-With': 'XMLHttpRequest',
});

export async function scrapeFalabella(query, minDiscount = 0) {
  const results = [];
  try {
    // Falabella expone API de búsqueda
    const params = {
      Ntt: query,
      page: 1,
      perPage: MAX_RESULTS_PER_QUERY,
      zone: 'Lima',
      channel: 'web',
      locale: 'es_PE',
      ...(minDiscount > 0 ? { sortBy: 'discount_desc' } : {}),
    };

    const { data } = await client.get(store.searchUrl, { params });

    const items =
      data?.data?.results ||
      data?.results ||
      data?.data?.products ||
      [];

    for (const item of items) {
      const prices = item.prices || item.price || {};
      const price = parseFloat(prices.normalPrice || prices.offerPrice || item.price || 0);
      const originalPrice = parseFloat(prices.originalPrice || prices.normalPrice || price);
      const discount = prices.discount || 0;

      if (minDiscount > 0 && discount < minDiscount) continue;

      results.push(
        normalizeProduct({
          store: store.name,
          name: item.displayName || item.name || '',
          price,
          originalPrice,
          discount,
          url: item.url
            ? item.url.startsWith('http')
              ? item.url
              : `${store.baseUrl}${item.url}`
            : '',
          image: item.thumbnail || item.images?.[0]?.url || '',
        })
      );
    }

    log(`[Falabella] "${query}" → ${results.length} resultados`);
  } catch (err) {
    // Fallback: scraping HTML de página de búsqueda
    try {
      const searchPage = `${store.baseUrl}/falabella-pe/search?Ntt=${encodeURIComponent(query)}`;
      const { data: html } = await client.get(searchPage);
      const fallback = parseFalabellaHtml(html, minDiscount);
      results.push(...fallback);
      log(`[Falabella] "${query}" HTML fallback → ${fallback.length} resultados`);
    } catch (htmlErr) {
      log(`[Falabella] Error en "${query}": ${err.message}`, 'warn');
    }
  }

  await sleep(store.rateLimit);
  return results;
}

function parseFalabellaHtml(html, minDiscount) {
  const $ = load(html);
  const items = [];

  $('.pod-item, [class*="pod-"], .search-results-item').each((_, el) => {
    const name = $(el).find('[class*="pod-title"], .pod-subTitle').first().text().trim();
    const priceEl = $(el).find('[class*="price-"], .pod-discount-price').first();
    const origEl = $(el).find('[class*="price-original"], .pod-regular-price').first();
    const url = $(el).find('a').first().attr('href') || '';
    const image = $(el).find('img').first().attr('src') || '';
    const discountText = $(el).find('[class*="discount"]').first().text().trim();

    const price = parseFloat(priceEl.text().replace(/[^\d.]/g, '')) || 0;
    const originalPrice = parseFloat(origEl.text().replace(/[^\d.]/g, '')) || price;
    const discount =
      parseFloat(discountText.replace(/[^\d.]/g, '')) ||
      (originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0);

    if (name && price > 0 && discount >= minDiscount) {
      items.push(
        normalizeProduct({
          store: STORES.falabella.name,
          name,
          price,
          originalPrice,
          discount,
          url: url.startsWith('http') ? url : `${STORES.falabella.baseUrl}${url}`,
          image,
        })
      );
    }
  });

  return items;
}
