import Anthropic from '@anthropic-ai/sdk';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const client = new Anthropic();

const SCHEMA = readFileSync(join(__dirname, 'config', 'schema.md'), 'utf8');

/**
 * Classify commits + diff into structured YAML changelog entries.
 *
 * @param {object} opts
 * @param {string} opts.commits  - Output of `git log --oneline`
 * @param {string} opts.diff     - Output of `git diff`
 * @param {string} opts.date     - ISO date string YYYY-MM-DD
 * @param {string} [opts.context]- Optional extra context (PR body, Slack message, etc.)
 * @returns {Promise<string>} YAML string
 */
export async function generate({ commits, diff, date, context }) {
  const userPrompt = [
    `Date: ${date}`,
    '',
    '## Commits',
    commits || '(no commit messages provided)',
    '',
    context ? `## Extra context\n${context}\n` : '',
    '## Diff',
    // Truncate diff to ~6000 chars to stay within limits while preserving signal
    diff ? diff.slice(0, 6000) + (diff.length > 6000 ? '\n... (truncated)' : '') : '(no diff provided)',
  ].join('\n');

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 2048,
    system: [
      {
        type: 'text',
        text: SCHEMA,
        cache_control: { type: 'ephemeral' }, // cache schema across repeated calls
      },
    ],
    messages: [{ role: 'user', content: userPrompt }],
  });

  const usage = response.usage;
  if (usage?.cache_read_input_tokens > 0) {
    console.log(`  cache hit: ${usage.cache_read_input_tokens} tokens read from cache`);
  }

  return response.content[0].text;
}
