import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const changelog = readFileSync(new URL('CHANGELOG.md', root), 'utf8');
const scriptPath = new URL('makeup.user.js', root);
const source = readFileSync(scriptPath, 'utf8');
const marker = /  \/\/ BEGIN GENERATED CHANGELOG\n[\s\S]*?\n  \/\/ END GENERATED CHANGELOG/g;
if ([...source.matchAll(marker)].length !== 1) throw new Error('Expected exactly one generated changelog block.');
const generated = '  // BEGIN GENERATED CHANGELOG\n  const embeddedChangelog = ' + JSON.stringify(changelog) + ';\n  // END GENERATED CHANGELOG';
const updated = source.replace(marker, () => generated);
if (process.argv.includes('--check')) {
  if (updated !== source) throw new Error('Embedded changelog is outdated. Run node scripts/sync-changelog.mjs.');
} else if (updated !== source) {
  writeFileSync(scriptPath, updated);
}
console.log('Embedded changelog is up to date.');
