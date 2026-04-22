# changelog-writer

Claude skill que genera entradas de changelog para CryptoComply a partir de notificaciones de deployment.

Captura screenshots con Playwright, genera contenido con voz de marca + SEO optimizado usando la Claude API con prompt caching.

---

## Requisitos

- Node.js 18+
- Una `ANTHROPIC_API_KEY` válida

---

## Instalación

```bash
cd skills/changelog-writer
npm install
npx playwright install chromium
```

---

## Uso

### Con URL (captura screenshot real)

```bash
export ANTHROPIC_API_KEY=sk-ant-...

node index.js \
  --feature "Sanctions Screening V2" \
  --url "https://app.cryptocomply.co/screening" \
  --description "Real-time screening across 250+ global watchlists"
```

### Sin browser (solo texto, sin --url)

```bash
node index.js \
  --feature "KYC Document Upload" \
  --no-browser \
  --description "New document upload flow with liveness check"
```

### Con contexto del PR (pipe JSON)

```bash
echo '{
  "feature": "Travel Rule Compliance",
  "url": "https://app.cryptocomply.co/travel-rule",
  "pr_body": "Implements FATF Recommendation 16. Adds originator/beneficiary fields to all transfers above $1000."
}' | node index.js
```

### Ver opciones

```bash
node index.js --help
```

---

## Output

Cada ejecución guarda un archivo en `output/`:

```
output/
  2026-04-22-sanctions-screening-v2.md
  screenshots/
    sanctions-screening-v2-viewport.png
    sanctions-screening-v2-full.png
```

Formato del archivo generado:

```markdown
---
title: Real-Time Sanctions Screening Across 250+ Watchlists
date: 2026-04-22
category: feature
seo_description: CryptoComply now screens transactions in real time across 250+ global sanctions lists, delivering results in under 200ms.
tags: sanctions, aml, screening, compliance
---

# Real-Time Sanctions Screening Across 250+ Watchlists

Teams can now screen transactions against 250+ global watchlists in real time...

## What's new

- Screen transactions against OFAC, UN, EU, and 247 additional lists simultaneously
- Results returned in under 200ms
- ...

## Why it matters

FATF Recommendation 16 requires...
```

---

## Flujo en producción (con Claude Code en Slack)

```
1. Tech team hace deploy y postea en #cryptocomply:
   "@Claude write changelog for KYC Upload V2 at https://staging.cryptocomply.co/kyc"

2. Claude Code in Slack detecta intento de coding, crea sesión

3. Corre automáticamente:
   node skills/changelog-writer/index.js \
     --feature "KYC Upload V2" \
     --url "https://staging.cryptocomply.co/kyc"

4. Playwright abre la URL, toma screenshots

5. Claude API genera la entrada con voz de marca de CryptoComply

6. Slack recibe: "Done" + link a la sesión con el .md listo
```

Documentación de Claude Code en Slack: https://code.claude.com/docs/en/slack

---

## Archivos

| Archivo | Qué hace |
|---|---|
| `SKILL.md` | Instrucciones que Claude lee para saber cuándo invocar la skill |
| `index.js` | Punto de entrada CLI — parsea args, orquesta el flujo |
| `capture.js` | Playwright: navega a la URL y captura 2 screenshots |
| `generate.js` | Claude API con prompt caching sobre el brand guide |
| `config/brand.md` | Voz de marca de CryptoComply + formato exacto de salida |
| `output/` | Archivos `.md` generados + screenshots |

---

## Variables de entorno

| Variable | Requerida | Descripción |
|---|---|---|
| `ANTHROPIC_API_KEY` | Sí | API key de Anthropic |

En Claude Code on the web la key ya está disponible automáticamente.
