import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { log } from './logger.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const resultsDir = join(__dirname, '..', 'results');

export function saveReport(runId, allResults) {
  mkdirSync(resultsDir, { recursive: true });

  // Guardar JSON crudo
  const jsonPath = join(resultsDir, `${runId}.json`);
  writeFileSync(jsonPath, JSON.stringify(allResults, null, 2), 'utf8');

  // Guardar reporte HTML legible
  const htmlPath = join(resultsDir, `${runId}.html`);
  writeFileSync(htmlPath, buildHtml(runId, allResults), 'utf8');

  // Guardar resumen de las mejores ofertas
  const summaryPath = join(resultsDir, `${runId}-summary.json`);
  writeFileSync(summaryPath, JSON.stringify(buildSummary(allResults), null, 2), 'utf8');

  log(`Reportes guardados → ${jsonPath}`);
  return { jsonPath, htmlPath, summaryPath };
}

function buildSummary(allResults) {
  const summary = {};
  for (const [targetId, storeMap] of Object.entries(allResults)) {
    const items = Object.values(storeMap).flat();
    const topDeals = items
      .filter((p) => p.discount >= 20)
      .sort((a, b) => b.discount - a.discount)
      .slice(0, 10);
    summary[targetId] = { total: items.length, topDeals };
  }
  return summary;
}

function buildHtml(runId, allResults) {
  const dateLabel = new Date().toLocaleString('es-PE', { timeZone: 'America/Lima' });

  const sections = Object.entries(allResults)
    .map(([targetId, storeMap]) => {
      const allItems = Object.values(storeMap).flat();
      const bestDeals = [...allItems]
        .sort((a, b) => b.discount - a.discount)
        .slice(0, 20);

      const rows = bestDeals
        .map(
          (p) => `
        <tr>
          <td>${p.store}</td>
          <td><a href="${p.url}" target="_blank" rel="noopener">${escHtml(p.name)}</a></td>
          <td>S/ ${p.price.toFixed(2)}</td>
          <td>${p.originalPrice > p.price ? `<s>S/ ${p.originalPrice.toFixed(2)}</s>` : '-'}</td>
          <td class="disc ${p.discount >= 80 ? 'high' : p.discount >= 50 ? 'mid' : ''}">
            ${p.discount > 0 ? `-${p.discount}%` : '-'}
          </td>
          <td>${p.scrapedAt.slice(11, 16)} Lima</td>
        </tr>`
        )
        .join('');

      return `
      <section>
        <h2>${escHtml(targetId.replace(/-/g, ' '))} <span class="count">${allItems.length} resultados</span></h2>
        <table>
          <thead><tr><th>Tienda</th><th>Producto</th><th>Precio</th><th>Antes</th><th>Dcto.</th><th>Hora</th></tr></thead>
          <tbody>${rows || '<tr><td colspan="6">Sin resultados</td></tr>'}</tbody>
        </table>
      </section>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ofertas ${dateLabel}</title>
<style>
  body { font-family: system-ui, sans-serif; max-width: 1200px; margin: 0 auto; padding: 1rem; background: #f5f5f5; }
  h1 { color: #1a1a2e; }
  h2 { color: #16213e; border-bottom: 2px solid #0f3460; padding-bottom: .4rem; }
  .count { font-size: .75rem; background: #0f3460; color: #fff; border-radius: 99px; padding: .2rem .6rem; vertical-align: middle; }
  table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,.1); margin-bottom: 2rem; }
  th { background: #16213e; color: #fff; padding: .6rem .8rem; text-align: left; font-size: .85rem; }
  td { padding: .5rem .8rem; border-bottom: 1px solid #eee; font-size: .85rem; vertical-align: top; }
  td a { color: #0f3460; text-decoration: none; }
  td a:hover { text-decoration: underline; }
  .disc { font-weight: bold; }
  .disc.mid { color: #e67e22; }
  .disc.high { color: #e74c3c; }
  section { margin-bottom: 3rem; }
</style>
</head>
<body>
<h1>🛍️ Ofertas del día — ${dateLabel}</h1>
<p>Run ID: <code>${runId}</code></p>
${sections}
</body>
</html>`;
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
