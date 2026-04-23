# entry-preparer

Turns a raw changelog draft into a public-ready Fern entry with:
- Consistent CryptoComply brand voice
- Screenshot of the feature (when a URL is provided)
- SEO-optimized title, description, and tags

## When to invoke

- After `changelog-writer` generates a raw entry and it needs to be polished for public
- When the team writes a quick description of a shipped feature and needs a clean entry
- Any time someone asks: "can you write this up for the public changelog?"

## Gather before running

- A raw description or draft of the feature (required)
- The URL of the feature in staging/prod (optional — triggers a screenshot)

## Invocation

```bash
cd skills/entry-preparer

# From a description
node index.js --draft "KYC now requires a liveness check before document upload"

# With a screenshot
node index.js --draft "KYC liveness check added to document upload" \
              --url "https://app.cryptocomply.co/kyc/upload"

# From the changelog-writer output
node index.js --file ../changelog-writer/output/2026-04-22-changelog.yaml

# Pipe from Slack message or PR body
echo "Added liveness check to KYC upload flow" | node index.js

# Preview without saving
node index.js --draft "..." --dry-run
```

## Output

`output/YYYY-MM-DD-{slug}.md` — Fern-compatible markdown:

```markdown
---
title: Liveness Check for KYC Document Upload
date: 2026-04-22
seo_title: KYC Liveness Verification | CryptoComply
seo_description: CryptoComply now requires a liveness check on KYC document uploads, reducing identity fraud risk for compliance teams.
tags: [kyc, onboarding, identity-verification, compliance]
---

Users must now complete a 3-second liveness check before submitting KYC documents.

![KYC liveness check](output/screenshots/kyc-liveness-check.png)

## What's new

- Liveness video required before document submission
- Automatic match against the uploaded ID photo
- Failed checks prompt retry without restarting the flow

## Why it matters

Identity fraud in onboarding is a primary AML risk vector. This check aligns with
FATF guidance on remote KYC and reduces synthetic identity risk at the point of entry.
```

## Environment

Requires `ANTHROPIC_API_KEY`.
For screenshots: `npm install playwright && npx playwright install chromium`
The skill works without Playwright — screenshots are skipped gracefully.
