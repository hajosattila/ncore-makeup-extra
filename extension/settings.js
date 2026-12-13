'use strict';

const extensionApi = globalThis.browser ?? globalThis.chrome;

const preferences = {
  enabled: true,
  torrentBrowserView: 'covers',
  releaseFiltersEnabled: true,
  blocklistEnabled: true,
  hideCoverless: false,
  hideAdBanners: false,
};
const backupDefaults = { ...preferences, blocklist: '' };

function validateSettings(values, defaults = backupDefaults) {
  if (!values || typeof values !== 'object' || Array.isArray(values)) {
    throw new Error('Érvénytelen beállításfájl.');
  }
  const result = {};
  for (const [key, fallback] of Object.entries(defaults)) {
    if (!Object.hasOwn(values, key)) continue;
    const value = values[key];
    if (typeof value !== typeof fallback ||
        (key === 'torrentBrowserView' && !['covers', 'list', 'original'].includes(value))) {
      throw new Error('Érvénytelen beállításfájl.');
    }
    result[key] = value;
  }
  return result;
}
