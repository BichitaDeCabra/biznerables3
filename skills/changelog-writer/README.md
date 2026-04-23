# changelog-writer

Claude skill: reads git commits + diff → generates a Fern-compatible markdown changelog entry.

Solves the real problem: devs write vague commit messages ("fix stuff", "updates").
The skill reads the actual diff, classifies every change, and writes clear documentation.

---

## Requisitos

- Node.js 18+
- `ANTHROPIC_API_KEY`

```bash
cd skills/changelog-writer
npm install
export ANTHROPIC_API_KEY=sk-ant-...
```

---

## Uso básico

```bash
# Diff HEAD vs main, guarda en output/
node index.js

# Desde un tag de release
node index.js --since v1.3.0

# Con contexto extra (PR body, mensaje de Slack)
node index.js --context "Adds liveness check to KYC. Affects analyst role."

# Ver output sin guardar
node index.js --dry-run
```

---

## Commit directo al repo del changelog

```bash
# Genera y hace commit en el directorio local output/
node index.js --commit

# Genera, hace commit Y push
node index.js --commit --push

# Apunta al repo de CryptoComply directamente
node index.js --changelog-dir /path/to/cryptocomply/changelog --commit --push
```

---

## Formato de salida (compatible con Fern)

```markdown
---
title: KYC Document Upload with Liveness Check
date: 2026-04-22
---

## Liveness Check for KYC Document Upload

**Type:** feature
**Roles:** analyst, compliance_officer

Users must now pass a 3-second liveness check before submitting KYC documents.

**How it works**
1. User uploads their ID document as usual.
2. A camera prompt appears for a short liveness video.
3. The system verifies the video matches the document photo.
4. On pass, the upload completes. On fail, the user is prompted to retry.

---

## Upgrade Liveness SDK Dependency

**Type:** internal

Updated vendor SDK from v2.8 to v3.1. No API surface change.
```

---

## Flujo en producción (Slack → changelog)

```
1. Tech team hace deploy y postea en #cryptocomply:
   "@Claude write changelog for this PR: [link]"

2. Claude Code in Slack crea sesión y corre:
   node skills/changelog-writer/index.js --since v1.3.0 --commit --push \
     --changelog-dir /path/to/cryptocomply/changelog

3. El archivo YYYY-MM-DD-changelog.md se commitea directo al repo
```

---

## Opciones completas

| Flag | Default | Descripción |
|---|---|---|
| `--base <ref>` | `main` | Base para el diff |
| `--head <ref>` | `HEAD` | Head para el diff |
| `--since <tag>` | — | Usa un tag como base |
| `--context <text>` | — | Contexto extra para Claude |
| `--changelog-dir <path>` | `./output` | Dónde guardar el archivo |
| `--commit` | false | Hace `git add` + `git commit` |
| `--push` | false | Hace `git push` después del commit |
| `--dry-run` | false | Imprime sin guardar |
