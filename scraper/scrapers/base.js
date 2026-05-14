import axios from 'axios';
import axiosRetry from 'axios-retry';
import { DEFAULT_HEADERS } from '../config.js';

axiosRetry(axios, {
  retries: 3,
  retryDelay: (retryCount) => retryCount * 1500,
  retryCondition: (err) =>
    axiosRetry.isNetworkOrIdempotentRequestError(err) || err.response?.status >= 500,
});

export function buildClient(extraHeaders = {}) {
  return axios.create({
    timeout: 20000,
    headers: { ...DEFAULT_HEADERS, ...extraHeaders },
  });
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function calcDiscount(originalPrice, currentPrice) {
  if (!originalPrice || originalPrice <= currentPrice) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

export function normalizeProduct({ store, name, price, originalPrice, url, image, discount }) {
  const disc = discount ?? calcDiscount(originalPrice, price);
  return {
    store,
    name: (name || '').trim(),
    price: Number(price) || 0,
    originalPrice: Number(originalPrice) || 0,
    discount: disc,
    url: url || '',
    image: image || '',
    scrapedAt: new Date().toISOString(),
  };
}
