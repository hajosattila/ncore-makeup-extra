runMakeup({
  version: typeof GM_info !== 'undefined' ? GM_info.script?.version : undefined,
  getValue: (key, fallback) => GM_getValue(key, fallback),
  setValue: (key, value) => GM_setValue(key, value),
  request: typeof GM_xmlhttpRequest === 'function' ? options => GM_xmlhttpRequest(options) : undefined,
  asset(path) {
    const branch = path.startsWith('images/') ? 'theme/default' : 'main';
    return 'https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/' + branch + '/' + path;
  },
});
