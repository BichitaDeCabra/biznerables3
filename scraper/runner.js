/**
 * runner.js — ejecuta todos los scrapers para todas las búsquedas configuradas
 * y guarda el reporte. Se llama desde el scheduler o manualmente.
 */
import { SEARCH_TARGETS, STORES } from './config.js';
import { scrapeRipley } from './scrapers/ripley.js';
import { scrapeFalabella } from './scrapers/falabella.js';
import { scrapePlazaVea } from './scrapers/plazavea.js';
import { scrapeOechsle } from './scrapers/oechsle.js';
import { scrapeTemu } from './scrapers/temu.js';
import { saveReport } from './utils/report.js';
import { log } from './utils/logger.js';

const SCRAPER_FNS = {
  ripley: scrapeRipley,
  falabella: scrapeFalabella,
  plazavea: scrapePlazaVea,
  oechsle: scrapeOechsle,
  temu: scrapeTemu,
};

export async function runAllScrapers() {
  const ts = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const runId = `run-${ts}`;

  log(`=== Iniciando scraping (${runId}) ===`);

  // Estructura: { [targetId]: { [storeName]: Product[] } }
  const allResults = {};

  for (const target of SEARCH_TARGETS) {
    log(`--- Buscando: ${target.label} ---`);
    allResults[target.id] = {};

    for (const [storeKey, storeConf] of Object.entries(STORES)) {
      if (!storeConf.enabled) continue;

      const scraperFn = SCRAPER_FNS[storeKey];
      if (!scraperFn) continue;

      allResults[target.id][storeConf.name] = [];

      for (const query of target.queries) {
        try {
          const items = await scraperFn(query, target.minDiscount);
          allResults[target.id][storeConf.name].push(...items);
        } catch (err) {
          log(`Error inesperado [${storeConf.name}] "${query}": ${err.message}`, 'error');
        }
      }

      // Deduplicar por URL dentro de la misma tienda
      const seen = new Set();
      allResults[target.id][storeConf.name] = allResults[target.id][storeConf.name].filter(
        (p) => {
          const key = p.url || p.name;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        }
      );

      const count = allResults[target.id][storeConf.name].length;
      log(`[${storeConf.name}] ${target.label} → ${count} productos únicos`);
    }
  }

  const paths = saveReport(runId, allResults);
  log(`=== Scraping completo. Reporte: ${paths.htmlPath} ===`);

  printHighlights(allResults);
  return { runId, allResults, paths };
}

function printHighlights(allResults) {
  log('\n🏆 TOP OFERTAS DE ESTA CORRIDA:');
  for (const [targetId, storeMap] of Object.entries(allResults)) {
    const allItems = Object.values(storeMap).flat();
    const top = [...allItems].sort((a, b) => b.discount - a.discount).slice(0, 3);
    if (top.length === 0) continue;
    log(`\n📦 ${targetId}:`);
    for (const p of top) {
      log(`  ${p.store} | ${p.name} | S/${p.price} | -${p.discount}% | ${p.url}`);
    }
  }
}
