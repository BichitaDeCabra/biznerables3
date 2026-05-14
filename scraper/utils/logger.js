import { createWriteStream, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const logsDir = join(__dirname, '..', 'results', 'logs');
mkdirSync(logsDir, { recursive: true });

const logFile = join(logsDir, `scraper-${new Date().toISOString().slice(0, 10)}.log`);
const stream = createWriteStream(logFile, { flags: 'a' });

const LEVELS = { info: '✅', warn: '⚠️ ', error: '❌' };

export function log(msg, level = 'info') {
  const ts = new Date().toLocaleString('es-PE', { timeZone: 'America/Lima' });
  const icon = LEVELS[level] ?? 'ℹ️ ';
  const line = `[${ts}] ${icon} ${msg}`;
  console.log(line);
  stream.write(line + '\n');
}
