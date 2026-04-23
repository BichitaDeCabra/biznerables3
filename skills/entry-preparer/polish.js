import Anthropic from '@anthropic-ai/sdk';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const client = new Anthropic();

const VOICE_GUIDE = readFileSync(join(__dirname, 'config', 'voice.md'), 'utf8');

/**
 * Polish a raw changelog draft into a public-ready Fern entry.
 *
 * @param {object} opts
 * @param {string}  opts.draft       - Raw draft or description of the feature
 * @param {string}  opts.date        - YYYY-MM-DD
 * @param {object} [opts.screenshot] - { path, alt } from screenshot.js, or null
 * @returns {Promise<string>} Fern-compatible markdown
 */
export async function polish({ draft, date, screenshot }) {
  const screenshotNote = screenshot
    ? `Screenshot captured at: ${screenshot.path} (alt: "${screenshot.alt}")`
    : 'No screenshot provided — omit the screenshot line from output.';

  const userPrompt = `Prepare a public changelog entry for CryptoComply.

Date: ${date}
${screenshotNote}

## Raw input
${draft}`;

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: [
      {
        type: 'text',
        text: VOICE_GUIDE,
        cache_control: { type: 'ephemeral' },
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
