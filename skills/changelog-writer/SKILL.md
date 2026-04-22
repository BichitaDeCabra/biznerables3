# changelog-writer

Generates a polished CryptoComply changelog entry from a deployment notification.
Takes a feature name + URL, captures screenshots with Playwright, and writes
a brand-voice-aligned, SEO-optimized entry via Claude API.

## When to invoke

- A deployment message appears in `#cryptocomply` Slack (e.g. "Deployed: KYC v2")
- Someone asks to document a new feature or improvement
- After a PR merge to the CryptoComply main branch

## Gather before running

1. **feature** — what shipped (e.g. "Real-time Sanctions Screening")
2. **url** — where to find the feature; staging or prod URL
3. **description / pr_body** — any technical context from the PR or thread (optional)

## Invocation

```bash
cd skills/changelog-writer
node index.js --feature "Feature Name" --url "https://..." [--description "..."] [--pr-body "..."]
```

Pipe JSON from Slack/CI context:

```bash
echo '{"feature":"...", "url":"...", "pr_body":"..."}' | node index.js
```

Skip browser (text-only, no URL available):

```bash
node index.js --feature "Feature Name" --description "..." --no-browser
```

## What this skill does

1. Navigates to `--url` with Playwright and captures 2 screenshots (full-page + above-fold)
2. Calls Claude API with the CryptoComply brand voice guide (prompt-cached) to generate the entry
3. Saves `output/YYYY-MM-DD-{slug}.md` and prints a preview

## Output format

Markdown with frontmatter (`title`, `date`, `category`, `seo_description`, `tags`)
followed by: lead paragraph → What's new bullets → Why it matters → optional tech note.

## Environment

Requires `ANTHROPIC_API_KEY`. If running inside Claude Code on the web the key
is already available. For local use: `export ANTHROPIC_API_KEY=sk-ant-...`
