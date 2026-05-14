// Configuración central del scraper de ofertas
export const TIMEZONE = 'America/Lima';

// Horarios de ejecución (hora Lima, UTC-5)
// Cron en UTC: 13:00, 19:00, 02:00
export const SCHEDULE_TIMES = [
  { cron: '0 13 * * *', label: '08:00 Lima' },
  { cron: '0 19 * * *', label: '14:00 Lima' },
  { cron: '0 2  * * *', label: '21:00 Lima' },
];

// Términos de búsqueda y filtros
export const SEARCH_TARGETS = [
  {
    id: 'casimeritos',
    label: 'Casimeritos / Lana de Camello',
    queries: ['casimeritos', 'casimir', 'lana casimir', 'tela casimir', 'cachemira'],
    minDiscount: 0,
    category: 'telas',
  },
  {
    id: 'docking-mac-m3',
    label: 'Docking Station Mac M3 Doble Monitor',
    queries: [
      'docking station mac m3',
      'hub thunderbolt mac doble monitor',
      'docking station thunderbolt dual',
      'usb c hub dual monitor mac',
      'dock mac m3',
      'thunderbolt dock dual display',
    ],
    minDiscount: 0,
    category: 'tecnologia',
  },
  {
    id: 'descuentos-80',
    label: 'Productos con +80% de descuento',
    queries: ['oferta', 'liquidacion', 'descuento'],
    minDiscount: 80,
    category: 'ofertas',
  },
  {
    id: 'juguetes-80',
    label: 'Juguetes con +80% de descuento',
    queries: ['juguetes', 'juguete', 'toys', 'muñeca', 'lego', 'puzzle'],
    minDiscount: 80,
    category: 'juguetes',
  },
];

// Configuración de cada tienda
export const STORES = {
  ripley: {
    name: 'Ripley',
    baseUrl: 'https://simple.ripley.com.pe',
    searchUrl: 'https://simple.ripley.com.pe/api/listing',
    enabled: true,
    rateLimit: 2000,
  },
  falabella: {
    name: 'Falabella',
    baseUrl: 'https://www.falabella.com.pe',
    searchUrl: 'https://www.falabella.com.pe/s/browse/v1/listing/pe',
    enabled: true,
    rateLimit: 2000,
  },
  plazavea: {
    name: 'Plaza Vea',
    baseUrl: 'https://www.plazavea.com.pe',
    searchUrl: 'https://www.plazavea.com.pe',
    enabled: true,
    rateLimit: 2500,
  },
  oechsle: {
    name: 'Oechsle',
    baseUrl: 'https://www.oechsle.pe',
    searchUrl: 'https://www.oechsle.pe',
    enabled: true,
    rateLimit: 2500,
  },
  temu: {
    name: 'Temu',
    baseUrl: 'https://www.temu.com',
    searchUrl: 'https://www.temu.com/api/poppy/v1/search',
    enabled: true,
    rateLimit: 3000,
  },
};

// Headers genéricos para simular navegador
export const DEFAULT_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  'Accept-Language': 'es-PE,es;q=0.9,en;q=0.8',
  Accept: 'application/json, text/html, */*',
  'Accept-Encoding': 'gzip, deflate, br',
  Connection: 'keep-alive',
};

export const MAX_RESULTS_PER_QUERY = 30;
export const MIN_PRICE = 0;
export const MAX_PRICE = 999999;
