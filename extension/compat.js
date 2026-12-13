(async function () {
  'use strict';

  if (!document.getElementById('main_all')) return;

  const values = await chrome.storage.local.get(null);
  const GM_info = { script: { version: chrome.runtime.getManifest().version } };

  function GM_getValue(key, fallback) {
    return Object.hasOwn(values, key) ? values[key] : fallback;
  }

  function GM_setValue(key, value) {
    values[key] = value;
    return chrome.storage.local.set({ [key]: value }).catch(console.error);
  }

  async function GM_xmlhttpRequest({ url, onload, onerror }) {
    try {
      const match = /^https:\/\/v3\.sg\.media-imdb\.com\/suggestion\/t\/(tt\d{7,})\.json$/.exec(url);
      if (!match) {
        onerror();
        return;
      }
      const result = await chrome.runtime.sendMessage({ type: 'imdb-year', id: match[1] });
      if (result) onload(result);
      else onerror();
    } catch {
      onerror();
    }
  }

  // The build inserts the userscript body here.
})().catch(console.error);
