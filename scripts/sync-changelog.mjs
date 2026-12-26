import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const changelogs = {
  hu: readFileSync(new URL('CHANGELOG.md', root), 'utf8'),
  en: readFileSync(new URL('CHANGELOG.en.md', root), 'utf8'),
};
const versions = {};
for (const [locale, changelog] of Object.entries(changelogs)) {
  const entries = [...changelog.matchAll(/^## (\d+(?:\.\d+)+)(?: .*)?$/gm)];
  versions[locale] = entries.map(([, version]) => version);
  if (!entries.length || new Set(versions[locale]).size !== entries.length) {
    throw new Error(`Invalid or duplicate release versions in the ${locale} changelog.`);
  }
  for (const [index, entry] of entries.entries()) {
    const body = changelog.slice(entry.index + entry[0].length, entries[index + 1]?.index ?? changelog.length);
    if (!/^- \S/m.test(body)) throw new Error(`Empty ${locale} changelog entry for ${entry[1]}.`);
  }
}
const firstBilingualVersion = '0.7.89';
if (versions.en.at(-1) !== firstBilingualVersion ||
    versions.en.some((version, index) => version !== versions.hu[index])) {
  throw new Error('Every new Hungarian changelog entry needs a matching English entry in release order.');
}

const scriptPath = new URL('makeup.user.js', root);
const source = readFileSync(scriptPath, 'utf8');
const marker = /  \/\/ BEGIN GENERATED CHANGELOG\n[\s\S]*?\n  \/\/ END GENERATED CHANGELOG/g;
if ([...source.matchAll(marker)].length !== 1) throw new Error('Expected exactly one generated changelog block.');
const generated = '  // BEGIN GENERATED CHANGELOG\n  const embeddedChangelogs = ' + JSON.stringify(changelogs) + ';\n  // END GENERATED CHANGELOG';
const updated = source.replace(marker, () => generated);
if (process.argv.includes('--check')) {
  if (updated !== source) throw new Error('Embedded changelog is outdated. Run node scripts/sync-changelog.mjs.');
} else if (updated !== source) {
  writeFileSync(scriptPath, updated);
}
console.log('Embedded changelogs are up to date.');
