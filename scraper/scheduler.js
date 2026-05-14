/**
 * scheduler.js — programa el scraper 3 veces al día en hora Lima (UTC-5)
 *
 * Horarios (hora Lima):
 *   08:00  →  13:00 UTC  →  cron: 0 13 * * *
 *   14:00  →  19:00 UTC  →  cron: 0 19 * * *
 *   21:00  →  02:00 UTC  →  cron: 0 2  * * *
 */
import cron from 'node-cron';
import { SCHEDULE_TIMES } from './config.js';
import { runAllScrapers } from './runner.js';
import { log } from './utils/logger.js';

let isRunning = false;

async function safeRun(label) {
  if (isRunning) {
    log(`⏭️  Omitiendo ${label}: ya hay un scraping en curso`, 'warn');
    return;
  }
  isRunning = true;
  log(`\n⏰ Ejecutando scraping programado — ${label}`);
  try {
    await runAllScrapers();
  } catch (err) {
    log(`Error crítico en scraping ${label}: ${err.message}`, 'error');
  } finally {
    isRunning = false;
  }
}

export function startScheduler() {
  log('📅 Scheduler iniciado. Horarios (hora Lima):');
  for (const { cron: expr, label } of SCHEDULE_TIMES) {
    log(`   ${label}  →  cron: ${expr}`);
    cron.schedule(expr, () => safeRun(label), { timezone: 'UTC' });
  }
  log('Esperando próxima ejecución... (Ctrl+C para detener)\n');
}
