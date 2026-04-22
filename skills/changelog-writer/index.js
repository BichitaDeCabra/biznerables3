#!/usr/bin/env node

/**
 * changelog-writer — Claude skill entry point
 *
 * Usage:
 *   node index.js --feature "Name" --url "https://..." [--description "..."] [--pr-body "..."]
 *   echo '{"feature":"...","url":"...","pr_body":"..."}' | node index.js
 *   node index.js --feature "Name" --no-browser --description "..."
 */

import { capture } from './capture.js';
import { generate } from './generate.js';
import { writeFileSync, mkdirSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

function printHelp() {
  console.log(`
changelog-writer — generate a CryptoComply changelog entry

Options:
  --feature     <name>   Feature name (required)
  --url         <url>    URL to screenshot
  --description <text>   Short description of what changed
  --pr-body     <text>   Full PR body / commit context
  --no-browser           Skip Playwright (text-only, no --url needed)
  --help                 Show this message

Pipe JSON:
  echo '{"feature":"...","url":"...","pr_body":"..."}' | node index.js
`);
}

function parseArgs(argv) {
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    switch (argv[i]) {
      case '--feature':      opts.feature = argv[++i]; break;
      case '--url':          opts.url = argv[++i]; break;
      case '--description':  opts.description = argv[++i]; break;
      case '--pr-body':      opts.pr_body = argv[++i]; break;
      case '--no-browser':   opts.no_browser = true; break;
      case '--help':         opts.help = true; break;
    }
  }
  return opts;
}

function toSlug(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function readStdin() {
  if (process.stdin.isTTY) return {};
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', chunk => { data += chunk; });
    process.stdin.on('end', () => {
      try { resolve(JSON.parse(data.trim())); }
      catch { resolve({}); }
    });
  });
}

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('Error: ANTHROPIC_API_KEY is not set.');
    console.error('Export it: export ANTHROPIC_API_KEY=sk-ant-...');
    process.exit(1);
  }

  const args = process.argv.slice(2);

  if (args.includes('--help') || args.length === 0) {
    printHelp();
    process.exit(0);
  }

  // Merge stdin JSON with CLI args (CLI wins)
  const stdin = await readStdin();
  const cli = parseArgs(args);
  const opts = { ...stdin, ...cli };

  if (!opts.feature) {
    console.error('Error: --feature is required.');
    process.exit(1);
  }

  const date = new Date().toISOString().split('T')[0];
  const slug = toSlug(opts.feature);

  console.log(`\nchangelog-writer`);
  console.log(`  feature : ${opts.feature}`);
  if (opts.url) console.log(`  url     : ${opts.url}`);
  console.log(`  date    : ${date}`);
  console.log('');

  // 1. Screenshots
  let screenshots = [];
  if (!opts.no_browser && opts.url) {
    console.log('Capturing screenshots...');
    try {
      screenshots = await capture(opts.url, slug);
      console.log(`  ${screenshots.length} screenshot(s) saved`);
    } catch (err) {
      console.warn(`  Screenshot failed (continuing without): ${err.message}`);
    }
  }

  // 2. Generate entry
  console.log('Generating changelog entry...');
  const entry = await generate({
    feature: opts.feature,
    description: opts.description,
    pr_body: opts.pr_body,
    url: opts.url,
    screenshots,
    date,
  });

  // 3. Save output
  const outputDir = join(__dirname, 'output');
  mkdirSync(outputDir, { recursive: true });
  const filename = `${date}-${slug}.md`;
  const outputPath = join(outputDir, filename);
  writeFileSync(outputPath, entry, 'utf8');

  console.log(`\nSaved: skills/changelog-writer/output/${filename}`);
  console.log('\n--- Preview ---\n');
  // Show first 600 chars
  const preview = entry.length > 600 ? entry.slice(0, 600) + '\n...' : entry;
  console.log(preview);
}

main().catch(err => {
  console.error(`\nFatal: ${err.message}`);
  process.exit(1);
});
