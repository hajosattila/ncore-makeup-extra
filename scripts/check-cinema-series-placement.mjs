import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../makeup.user.js', import.meta.url), 'utf8');
const functions = ['normalizeTitle', 'seriesTags', 'cinemaSeriesPlacement'].map(name => {
  const match = source.match(new RegExp(`^  function ${name}\\([\\s\\S]*?^  }`, 'm'));
  assert.ok(match, `Missing userscript function ${name}`);
  return match[0];
});
const { cinemaSeriesPlacement, seriesTags } = runInNewContext(
  functions.join('\n') + '\n({ cinemaSeriesPlacement, seriesTags });',
  { t: key => key },
);

for (const [season, suffix] of [
  [1, 'S01.1080p.WEB-DL-GROUP'],
  [2, 'S02.2160p.DV.HDR.WEB-DL-GROUP'],
  [3, 'S03.720p.WEBRip-GROUP'],
]) {
  test(`S${season} keeps the season without claiming a complete pack`, () => {
    const title = 'Title.' + suffix;
    assert.equal(seriesTags(title).season[0], String(season));
    const placement = cinemaSeriesPlacement(title);
    assert.equal(placement.key, 'season:' + season);
    assert.equal(placement.selection, 'season');
    assert.equal(placement.selectionLabel, 'cinema.series.seasonReleases');
  });
}

test('explicit packs, specials, individual episodes, and episode bundles keep their placement', () => {
  for (const [suffix, key, selection] of [
    ['S01.Complete.1080p', 'season:1', 'pack'],
    ['S01-S03.2160p', 'multi', undefined],
    ['Complete.Series.1080p', 'complete', undefined],
    ['S00.1080p', 'season:0', 'specials'],
    ['S01E02.1080p', 'season:1', '2'],
    ['S01E02-E04.1080p', 'season:1', '2,3,4'],
    ['S01E02E06.1080p', 'season:1', '2,6'],
  ]) {
    const placement = cinemaSeriesPlacement('Title.' + suffix);
    assert.equal(placement.key, key, suffix);
    assert.equal(placement.selection, selection, suffix);
  }
});

test('contradictory markers stay unclassified and release size or group numbers do not supply a season', () => {
  for (const suffix of ['S03-S01.720p', 'S01E02.S02E01.1080p', 'S01E02.Complete.Season.1080p']) {
    assert.equal(cinemaSeriesPlacement('Title.' + suffix).key, 'other');
  }
  assert.equal(cinemaSeriesPlacement('Title.2024.40GiB.2160p-GROUP06'), undefined);
});
