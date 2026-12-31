import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../makeup.user.js', import.meta.url), 'utf8');
const policy = source.match(/^  const sportsKeywords = [\s\S]*?(?=^  \/\/ BEGIN GENERATED CHANGELOG)/m);
const normalizer = source.match(/^  function normalizeTitle\([\s\S]*?^  }/m);
assert.ok(policy && normalizer, 'Missing the userscript sports policy or title normalizer');
const { isSportsTitle, normalizeTitle } = runInNewContext(
  policy[0] + normalizer[0] + '\n({ isSportsTitle, normalizeTitle });',
);

test('the exact broadcast catalogue title covers abbreviated release names', () => {
  assert.ok(isSportsTitle(normalizeTitle('MOTD.2024.12.29.1080p'), 'Match of the Day'));
});

test('dated or episodic releases of the broadcast can be recognized without catalogue metadata', () => {
  for (const name of ['Match.of.the.Day.2024.12.29.1080p', 'Match.of.the.Day.S19E01.1080p']) {
    assert.ok(isSportsTitle(normalizeTitle(name)), name);
  }
});

test('similar titles remain eligible and established sports patterns still match', () => {
  assert.equal(isSportsTitle(normalizeTitle('Match.of.the.Daydream.1080p'), 'Match of the Daydream'), false);
  assert.equal(isSportsTitle(normalizeTitle('A.Match.of.the.Day.2024.1080p')), false);
  assert.ok(isSportsTitle(normalizeTitle('NBA.Tonight.1080p')));
});
