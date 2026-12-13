'use strict';

extensionApi.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!sender.url?.startsWith('https://ncore.pro/') || message?.type !== 'imdb-year' ||
      typeof message.id !== 'string' || !/^tt\d{7,}$/.test(message.id)) return;

  fetch('https://v3.sg.media-imdb.com/suggestion/t/' + message.id + '.json', {
    credentials: 'omit',
    redirect: 'error',
    signal: AbortSignal.timeout(5000),
  }).then(async response => ({
    status: response.status,
    response: response.ok ? await response.json() : null,
  })).then(sendResponse, () => sendResponse(null));

  return true;
});

extensionApi.storage.onChanged.addListener((changes, area) => {
  const values = Object.fromEntries(Object.keys(preferences)
    .filter(key => changes[key]?.newValue !== undefined)
    .map(key => [key, changes[key].newValue]));
  if (!Object.keys(values).length) return;

  extensionApi.storage.local.get(['syncEnabled', ...Object.keys(values)]).then(async local => {
    if (!local.syncEnabled) return;
    if (area === 'local') {
      const current = await extensionApi.storage.sync.get(Object.keys(values));
      const updates = Object.fromEntries(Object.entries(values)
        .filter(([key, value]) => local[key] === value && current[key] !== value));
      if (Object.keys(updates).length) await extensionApi.storage.sync.set(updates);
    } else if (area === 'sync') {
      const updates = validateSettings(values, preferences);
      for (const key of Object.keys(updates)) {
        if (local[key] === updates[key]) delete updates[key];
      }
      if (Object.keys(updates).length) await extensionApi.storage.local.set(updates);
    }
  }).catch(console.error);
});
