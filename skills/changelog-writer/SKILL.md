# changelog-writer

Reads git commits and the actual diff to generate structured YAML changelog entries.
Solves the problem of devs writing vague commit messages ("fix stuff", "updates").

Classifies every change into one of three types:
- `user_change` — existing behavior changed; includes which roles are affected
- `feature` — new capability with a how_it_works explanation
- `internal` — backend/non-user-facing; still documented

## When to invoke

- After a PR is merged to main in the CryptoComply repo
- When the tech team posts a deployment notification in Slack
- When someone asks "what changed in this release?"

## Gather before running

- Which branch/tag is the base (usually `main` or the last release tag)
- Optional: PR body or Slack message for extra context

## Invocation

```bash
cd skills/changelog-writer

# Default: diff HEAD vs main, past commits
node index.js

# Explicit refs
node index.js --base main --head feature/kyc-v2

# Since a release tag
node index.js --since v1.3.0

# With extra context from the PR
node index.js --context "Adds liveness check to KYC upload. Affects analyst and compliance_officer roles."

# Preview without saving
node index.js --dry-run
```

## Output

`output/YYYY-MM-DD-changelog.yaml` — one YAML file per run with all classified entries:

```yaml
- type: feature
  date: "2026-04-22"
  commit: "a1b2c3d"
  title: "Liveness Check for KYC Document Upload"
  description: "Users must now pass a liveness check before submitting KYC documents."
  how_it_works: |
    1. User uploads their ID document as usual.
    2. A camera prompt appears for a short liveness video (3 seconds).
    3. The system verifies the video matches the document photo.
    4. On pass, the upload completes. On fail, the user is prompted to retry.
  applies_to_roles: [analyst, compliance_officer]
  enabled_by_default: true

- type: internal
  date: "2026-04-22"
  commit: "e5f6g7h"
  title: "Upgrade liveness SDK to v3.1"
  technical_summary: "Replaced vendor SDK dependency. No API surface change."
  user_impact: none
```

## Environment

Requires `ANTHROPIC_API_KEY`. Available automatically inside Claude Code on the web.
For local use: `export ANTHROPIC_API_KEY=sk-ant-...`

Must be run from inside the target git repository (or pass `--base`/`--head` refs).
