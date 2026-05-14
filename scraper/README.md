# Biznerables Scraper de Ofertas

Scraper automático que busca ofertas 3 veces al día en **Ripley, Falabella, Plaza Vea, Oechsle y Temu** (Perú).

## Qué busca

| Categoría | Detalle |
|-----------|---------|
| **Casimeritos** | casimeritos, casimir, lana casimir, tela casimir, cachemira |
| **Docking Station Mac M3** | hubs Thunderbolt / USB-C para doble monitor, Mac M3 |
| **Descuentos +80%** | cualquier producto con más del 80% de descuento |
| **Juguetes +80%** | juguetes y toys con más del 80% de descuento |

## Horarios (hora Lima, UTC-5)

| Hora Lima | Cron (UTC) |
|-----------|------------|
| 08:00 | `0 13 * * *` |
| 14:00 | `0 19 * * *` |
| 21:00 | `0 2  * * *` |

## Instalación

```bash
cd scraper
npm install
npx playwright install chromium   # para Temu
```

## Uso

```bash
# Ver configuración sin ejecutar
node index.js --test

# Ejecutar ahora (una sola vez)
node index.js --once

# Arrancar scheduler (corre indefinidamente)
node index.js
```

## Resultados

Cada corrida genera en `results/`:

- `run-<timestamp>.json` — datos crudos de todos los productos
- `run-<timestamp>.html` — reporte visual con tabla de mejores ofertas
- `run-<timestamp>-summary.json` — top 10 por categoría
- `logs/scraper-<fecha>.log` — log de la corrida

## Arquitectura

```
scraper/
├── index.js          # Punto de entrada (scheduler o --once)
├── scheduler.js      # Cron jobs con node-cron
├── runner.js         # Orquesta todos los scrapers
├── config.js         # Búsquedas, tiendas y horarios
├── scrapers/
│   ├── base.js       # Utilidades compartidas (axios, normalizer)
│   ├── ripley.js     # API REST de Ripley
│   ├── falabella.js  # API de Falabella
│   ├── plazavea.js   # VTEX (Plaza Vea)
│   ├── oechsle.js    # VTEX (Oechsle / InRetail)
│   └── temu.js       # Playwright headless (Temu)
├── utils/
│   ├── logger.js     # Logger con timestamp Lima
│   └── report.js     # Genera JSON + HTML
└── results/          # Reportes generados (gitignored)
```

## Notas

- Temu requiere **Playwright** (Chromium headless) por su JS pesado.
- Todos los scrapers tienen fallback HTML si la API falla.
- Rate limiting configurable por tienda en `config.js`.
- Los resultados en `results/` están en `.gitignore`.
