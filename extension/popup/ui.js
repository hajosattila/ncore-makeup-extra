'use strict';

const local = extensionApi.storage.local;
const project = 'https://github.com/hajosattila/ncore-makeup-extra';
const status = document.querySelector('[role=status]');
const controls = [...document.querySelectorAll('input[name]')];
const sync = document.querySelector('#sync');
const version = extensionApi.runtime.getManifest().version;
document.querySelector('.version').textContent = 'v' + version + ' · Archttila';

async function render() {
  const values = { ...preferences, ...await local.get([...Object.keys(preferences), 'syncEnabled']) };
  for (const control of controls) {
    control.checked = control.type === 'radio' ? values[control.name] === control.value : values[control.name];
    control.disabled = control.name !== 'enabled' &&
      (!values.enabled || (control.hasAttribute('data-covers') && values.torrentBrowserView !== 'covers'));
  }
  if (sync) sync.checked = Boolean(values.syncEnabled);
}

function run(handler) {
  return async event => {
    try {
      await handler(event);
    } catch (error) {
      status.textContent = error.message || 'A művelet nem sikerült.';
      await render();
    }
  };
}

for (const control of controls) {
  control.addEventListener('change', run(async () => {
    const value = control.type === 'radio' ? control.value : control.checked;
    const values = { [control.name]: value };
    if (control.type === 'radio') values.torrentBrowserViewMigrated = true;
    await local.set(values);
    await render();
  }));
}
extensionApi.storage.onChanged.addListener(() => render().catch(console.error));

document.querySelector('[data-export]').addEventListener('click', run(async () => {
  const settings = { ...backupDefaults, ...await local.get(Object.keys(backupDefaults)) };
  const url = URL.createObjectURL(new Blob([JSON.stringify({ format: 1, settings }, null, 2)],
    { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ncore-makeup-extra-backup.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Mentés elkészült.';
}));

const file = document.createElement('input');
file.type = 'file';
file.accept = '.json,application/json';
document.querySelector('[data-import]').addEventListener('click', () => file.click());
file.addEventListener('change', run(async () => {
  const selected = file.files[0];
  file.value = '';
  if (!selected) return;
  if (selected.size > 2_000_000) throw new Error('A kiválasztott fájl túl nagy.');
  const backup = JSON.parse(await selected.text());
  if (backup?.format !== 1) throw new Error('Ismeretlen mentési formátum.');
  const values = validateSettings(backup.settings);
  if (!Object.keys(values).length) throw new Error('A mentésben nincs beállítás.');
  if (values.torrentBrowserView) values.torrentBrowserViewMigrated = true;
  await local.set(values);
  status.textContent = 'Beállítások visszaállítva.';
  await render();
}));

document.querySelector('#options')?.addEventListener('click', run(() => extensionApi.runtime.openOptionsPage()));
sync?.addEventListener('change', run(async () => {
  sync.disabled = true;
  try {
    if (sync.checked) {
      const remote = validateSettings(await extensionApi.storage.sync.get(Object.keys(preferences)), preferences);
      const current = await local.get(Object.keys(preferences));
      await extensionApi.storage.sync.set({ ...preferences, ...current, ...remote });
      await local.set({ ...remote, syncEnabled: true, torrentBrowserViewMigrated: true });
    } else {
      await local.set({ syncEnabled: false });
    }
  } finally {
    sync.disabled = false;
  }
}));

document.querySelector('#report')?.addEventListener('submit', run(async event => {
  event.preventDefault();
  const url = new URL(project + '/issues/new');
  url.searchParams.set('title', document.querySelector('#summary').value);
  url.searchParams.set('body', 'Bővítményverzió: ' + version + '\n\n' + document.querySelector('#steps').value);
  await extensionApi.tabs.create({ url: url.href });
}));

const changes = document.querySelector('#changes');
if (changes) {
  fetch(extensionApi.runtime.getURL('CHANGELOG.md')).then(response => response.text()).then(text => {
    changes.textContent = '0.7.60.3 – Popupméret, magyar feliratok és térközök.\n0.7.60.2 – A tervet követő böngészőmenü és közös build.\n0.7.60.1 – Mentés, szinkronizálás és Firefox-csomag.\n\n' + text;
  }).catch(console.error);
}
render().catch(console.error);
