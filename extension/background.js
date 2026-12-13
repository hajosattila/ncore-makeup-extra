'use strict';

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (sender.origin !== 'https://ncore.pro' || message?.type !== 'imdb-year' ||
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
