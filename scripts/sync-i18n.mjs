import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const localeDirectory = new URL('locales/', root);
const scriptPath = new URL('makeup.user.js', root);
const source = readFileSync(scriptPath, 'utf8');
const marker = /  \/\/ BEGIN GENERATED LOCALES\n[\s\S]*?\n  \/\/ END GENERATED LOCALES/g;
if ([...source.matchAll(marker)].length !== 1) throw new Error('Expected exactly one generated locale block.');

function parseDictionary(json, filename) {
  const dictionary = JSON.parse(json);
  if (!dictionary || typeof dictionary !== 'object' || Array.isArray(dictionary) || !Object.keys(dictionary).length) {
    throw new Error(`${filename}: expected a non-empty JSON object.`);
  }

  // JSON.parse overwrites duplicate keys. Track decoded names in each JSON object.
  const scopes = [];
  for (const token of json.matchAll(/"(?:[^"\\]|\\[\s\S])*"(\s*:)?|[{}]/g)) {
    if (token[0] === '{') scopes.push(new Set());
    else if (token[0] === '}') scopes.pop();
    else if (token[1]) {
      const key = JSON.parse(token[0].slice(0, -token[1].length));
      const keys = scopes.at(-1);
      if (keys.has(key)) throw new Error(`${filename}: duplicate key "${key}".`);
      keys.add(key);
    }
  }
  return dictionary;
}

function placeholderSignature(message, label) {
  if (typeof message !== 'string' || !message.trim()) throw new Error(`${label}: expected non-empty text.`);
  const placeholders = new Set();
  const remaining = message.replace(/\{([a-zA-Z]\w*)\}/g, (_, name) => {
    placeholders.add(name);
    return '';
  });
  if (/[{}]/.test(remaining)) throw new Error(`${label}: invalid placeholder.`);
  return [...placeholders].sort().join(',');
}

function validateMessage(value, locale, key, categories) {
  const label = `${locale}: ${key}`;
  if (typeof value === 'string') return { value, signature: placeholderSignature(value, label) };

  if (!value || Array.isArray(value) || typeof value !== 'object' || !Object.hasOwn(value, 'other')) {
    throw new Error(`${label}: expected text or a plural object with an "other" form.`);
  }
  const signature = placeholderSignature(value.other, `${label}.other`);
  if (!signature.split(',').includes('count')) throw new Error(`${label}: plural text needs {count}.`);
  const forms = Object.keys(value).sort();
  for (const form of forms) {
    if (!categories.includes(form)) throw new Error(`${label}: unexpected plural form "${form}".`);
    if (placeholderSignature(value[form], `${label}.${form}`) !== signature) {
      throw new Error(`${label}: inconsistent plural placeholders.`);
    }
  }
  return { value: Object.fromEntries(forms.map(form => [form, value[form]])), signature, plural: true };
}

const dictionaries = new Map();
for (const filename of readdirSync(localeDirectory).filter(name => name.endsWith('.json')).sort()) {
  const locale = filename.slice(0, -5);
  if (Intl.getCanonicalLocales(locale)[0] !== locale) throw new Error(`Invalid locale filename: ${filename}.`);
  const json = readFileSync(new URL(filename, localeDirectory), 'utf8');
  dictionaries.set(locale, parseDictionary(json, filename));
}
if (!dictionaries.has('hu') || !dictionaries.has('en')) throw new Error('Both hu.json and en.json are required.');

const application = source.replace(marker, '');
// The settings table stores the hint key as the final string in each row.
const settingsTable = application.match(/^    const settings = \[\n([\s\S]*?)^    \];/m)?.[1].trim();
if (!settingsTable) throw new Error('Missing settings hint table in makeup.user.js.');
for (const row of settingsTable.split(/\r?\n/).filter(line => line.trim())) {
  const hint = row.match(/,\s*(['"])(settings\.\w+Hint)\1\s*\],\s*$/);
  if (!hint) throw new Error(`Invalid or missing settings hint key in makeup.user.js: ${row.trim()}`);
  const key = hint[2];
  for (const locale of ['hu', 'en']) {
    if (!Object.hasOwn(dictionaries.get(locale), key)) {
      throw new Error(`${locale}: unknown settings hint key "${key}" in makeup.user.js.`);
    }
  }
}

const base = dictionaries.get('hu');
const keys = Object.keys(base).sort();
const keyPattern = /^[a-z][a-zA-Z0-9]*(?:\.[a-z][a-zA-Z0-9]*)+$/;
const baseCategories = new Intl.PluralRules('hu').resolvedOptions().pluralCategories;
const baseMessages = new Map(keys.map(key => {
  if (!keyPattern.test(key)) throw new Error(`Invalid translation key "${key}".`);
  return [key, validateMessage(base[key], 'hu', key, baseCategories)];
}));

const generatedDictionaries = Object.fromEntries([...dictionaries].map(([locale, entries]) => {
  for (const key of Object.keys(entries)) {
    if (!baseMessages.has(key)) throw new Error(`${locale}: unexpected key "${key}".`);
  }
  const categories = new Intl.PluralRules(locale).resolvedOptions().pluralCategories;
  const messages = keys.map(key => {
    if (!Object.hasOwn(entries, key)) throw new Error(`${locale}: missing key "${key}".`);
    const message = locale === 'hu' ? baseMessages.get(key) : validateMessage(entries[key], locale, key, categories);
    const original = baseMessages.get(key);
    if (message.signature !== original.signature || message.plural !== original.plural) {
      throw new Error(`${locale}: placeholders or plural type differ from Hungarian for "${key}".`);
    }
    return [key, message.value];
  });
  return [locale, Object.fromEntries(messages)];
}));

for (const [, quote, key] of application.matchAll(/\bt\s*\(\s*(['"`])((?:\\.|(?!\1)[^\\\r\n])*)\1\s*(?=[,)])/g)) {
  if (quote === '`' && key.includes('${')) continue;
  if (!baseMessages.has(key)) throw new Error(`Unknown translation reference "${key}" in makeup.user.js.`);
}

const generated = '  // BEGIN GENERATED LOCALES\n  const translations = ' +
  JSON.stringify(generatedDictionaries) + ';\n  // END GENERATED LOCALES';
const updated = source.replace(marker, () => generated);
if (process.argv.includes('--check')) {
  if (updated !== source) throw new Error('Embedded locales are outdated. Run node scripts/sync-i18n.mjs.');
} else if (updated !== source) {
  writeFileSync(scriptPath, updated);
}
console.log(`Embedded locales are up to date (${keys.length} keys, ${dictionaries.size} languages).`);
