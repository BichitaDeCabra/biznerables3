#!/usr/bin/env node
/**
 * Biznerables Scraper — punto de entrada
 *
 * Modos:
 *   node index.js           → arranca el scheduler (3x/día)
 *   node index.js --once    → ejecuta ahora una sola vez y sale
 *   node index.js --test    → muestra la configuración sin ejecutar
 */
import { startScheduler } from './scheduler.js';
import { runAllScrapers } from './runner.js';
import { SEARCH_TARGETS, STORES, SCHEDULE_TIMES } from './config.js';
import { log } from './utils/logger.js';

const args = process.argv.slice(2);

if (args.includes('--test')) {
  console.log('\n=== CONFIGURACIÓN DEL SCRAPER ===\n');
  console.log('Tiendas habilitadas:');
  for (const [k, s] of Object.entries(STORES)) {
    console.log(`  ${s.enabled ? '✅' : '❌'} ${s.name} (${k})`);
  }
  console.log('\nBúsquedas configuradas:');
  for (const t of SEARCH_TARGETS) {
    console.log(`  📦 ${t.label} (min descuento: ${t.minDiscount}%)`);
    for (const q of t.queries) console.log(`       → "${q}"`);
  }
  console.log('\nHorarios diarios (hora Lima):');
  for (const { cron, label } of SCHEDULE_TIMES) {
    console.log(`  ⏰ ${label}  (cron UTC: ${cron})`);
  }
  console.log('\nUso:');
  console.log('  node index.js          → arranca el scheduler');
  console.log('  node index.js --once   → ejecuta ahora y sale');
  console.log('  node index.js --test   → muestra esta configuración\n');
  process.exit(0);
}

if (args.includes('--once')) {
  log('Ejecución única solicitada (--once)');
  runAllScrapers()
    .then(() => {
      log('Ejecución única completada.');
      process.exit(0);
    })
    .catch((err) => {
      log(`Error fatal: ${err.message}`, 'error');
      process.exit(1);
    });
} else {
  startScheduler();
}
