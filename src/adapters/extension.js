(async function () {
  'use strict';

  if (!document.getElementById('main_all')) return;

  const values = await extensionApi.storage.local.get(null);
  extensionApi.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (Object.keys(changes).some(key => Object.hasOwn(backupDefaults, key) &&
        changes[key].newValue !== values[key])) location.reload();
  });
  if (values.enabled === false) return;

  function getValue(key, fallback) {
    return Object.hasOwn(values, key) ? values[key] : fallback;
  }

  function setValue(key, value) {
    values[key] = value;
    return extensionApi.storage.local.set({ [key]: value }).catch(console.error);
  }

  async function request({ url, onload, onerror }) {
    try {
      const match = /^https:\/\/v3\.sg\.media-imdb\.com\/suggestion\/t\/(tt\d{7,})\.json$/.exec(url);
      if (!match) {
        onerror();
        return;
      }
      const result = await extensionApi.runtime.sendMessage({ type: 'imdb-year', id: match[1] });
      if (result) onload(result);
      else onerror();
    } catch {
      onerror();
    }
  }

  runMakeup({
    version: extensionApi.runtime.getManifest().version,
    getValue,
    setValue,
    request,
    asset: path => extensionApi.runtime.getURL(path),
  });
})().catch(console.error);
