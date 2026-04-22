import Anthropic from '@anthropic-ai/sdk';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const client = new Anthropic();

// Loaded once; the cache_control block tells Claude API to cache it across calls.
const BRAND_GUIDE = readFileSync(join(__dirname, 'config', 'brand.md'), 'utf8');

/**
 * Generate a changelog entry.
 *
 * @param {object} opts
 * @param {string}   opts.feature     - Feature name / title
 * @param {string}  [opts.description]- Short description of what changed
 * @param {string}  [opts.pr_body]    - Full PR body / commit messages
 * @param {string}  [opts.url]        - URL that was screenshotted
 * @param {Array}   [opts.screenshots]- [{ path, label }] from capture.js
 * @param {string}   opts.date        - ISO date string (YYYY-MM-DD)
 * @returns {Promise<string>} Markdown content
 */
export async function generate({ feature, description, pr_body, url, screenshots = [], date }) {
  const screenshotNote = screenshots.length > 0
    ? `Screenshots captured (relative paths from output/):\n${screenshots.map(s => `- ${s.label}: ${s.path}`).join('\n')}`
    : 'No screenshots captured (text-only mode).';

  const userPrompt = `Generate a changelog entry for the following CryptoComply update.

Feature: ${feature}
Date: ${date}
${description ? `Description: ${description}` : ''}
${pr_body ? `PR / commit context:\n${pr_body}` : ''}
${url ? `Feature URL: ${url}` : ''}
${screenshotNote}`;

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: [
      {
        type: 'text',
        text: BRAND_GUIDE,
        cache_control: { type: 'ephemeral' }, // Cache brand guide — saves tokens on repeated calls
      },
    ],
    messages: [{ role: 'user', content: userPrompt }],
  });

  const entry = response.content[0].text;

  // Log cache performance for transparency
  const usage = response.usage;
  if (usage?.cache_read_input_tokens > 0) {
    console.log(`   Cache hit: ${usage.cache_read_input_tokens} tokens read from cache`);
  }

  return entry;
}
