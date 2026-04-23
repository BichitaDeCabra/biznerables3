#!/usr/bin/env node

/**
 * entry-preparer — Claude skill entry point
 *
 * Takes a raw changelog draft (or description) and produces a public-ready
 * Fern markdown entry with brand voice, optional screenshot, and SEO metadata.
 *
 * Usage:
 *   node index.js --draft "Added liveness check to KYC upload"
 *   node index.js --draft "..." --url "https://app.cryptocomply.co/kyc"
 *   node index.js --file raw-entry.md
 *   echo "Raw draft text" | node index.js
 *   node index.js --help
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { polish } from './polish.js';
import { screenshot as capture } from './screenshot.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

function printHelp() {
  console.log(`
entry-preparer — raw draft → public changelog entry (brand voice + screenshot + SEO)

Options:
  --draft  <text>   Raw description or draft of the feature (required if no --file)
  --file   <path>   Read draft from a file (e.g. output from changelog-writer)
  --url    <url>    Take a screenshot of this URL and embed it in the entry
  --dry-run         Print to stdout, don't save file
  --help

Pipe draft via stdin:
  echo "Added liveness check to KYC upload flow" | node index.js

Examples:
  node index.js --draft "KYC now requires a liveness check before document upload"
  node index.js --draft "..." --url "https://app.cryptocomply.co/kyc/upload"
  node index.js --file ../changelog-writer/output/2026-04-22-changelog.yaml
`);
}

function parseArgs(argv) {
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    switch (argv[i]) {
      case '--draft':    opts.draft = argv[++i]; break;
      case '--file':     opts.file = argv[++i]; break;
      case '--url':      opts.url = argv[++i]; break;
      case '--dry-run':  opts.dryRun = true; break;
      case '--help':     opts.help = true; break;
    }
  }
  return opts;
}

async function readStdin() {
  if (process.stdin.isTTY) return '';
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', c => { data += c; });
    process.stdin.on('end', () => resolve(data.trim()));
  });
}

function toSlug(text) {
  return text.slice(0, 40).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('Error: ANTHROPIC_API_KEY is not set.\nExport it: export ANTHROPIC_API_KEY=sk-ant-...');
    process.exit(1);
  }

  const args = process.argv.slice(2);
  if (args.includes('--help')) { printHelp(); process.exit(0); }

  const opts = parseArgs(args);
  const date = new Date().toISOString().split('T')[0];

  // Resolve draft from --draft, --file, or stdin
  let draft = opts.draft || '';
  if (!draft && opts.file) {
    draft = readFileSync(resolve(opts.file), 'utf8').trim();
  }
  if (!draft) {
    draft = await readStdin();
  }
  if (!draft) {
    console.error('Error: provide a draft via --draft, --file, or stdin.');
    process.exit(1);
  }

  console.log(`\nentry-preparer`);
  console.log(`  date : ${date}`);
  if (opts.url) console.log(`  url  : ${opts.url}`);
  console.log('');

  // Optional screenshot
  let shot = null;
  if (opts.url) {
    console.log('Capturing screenshot...');
    const screenshotDir = join(__dirname, 'output', 'screenshots');
    shot = await capture(opts.url, toSlug(draft), screenshotDir);
    if (shot) console.log(`  saved: ${shot.path}`);
  }

  // Polish with Claude
  console.log('Preparing entry...');
  const entry = await polish({ draft, date, screenshot: shot });

  if (opts.dryRun) {
    console.log('\n--- Output (dry-run) ---\n');
    console.log(entry);
    return;
  }

  const outputDir = join(__dirname, 'output');
  mkdirSync(outputDir, { recursive: true });
  const filename = `${date}-${toSlug(draft)}.md`;
  const outputPath = join(outputDir, filename);
  writeFileSync(outputPath, entry, 'utf8');

  console.log(`\nSaved: skills/entry-preparer/output/${filename}`);
  console.log('\n--- Preview ---\n');
  console.log(entry.slice(0, 700) + (entry.length > 700 ? '\n...' : ''));
}

main().catch(err => {
  console.error(`\nFatal: ${err.message}`);
  process.exit(1);
});
