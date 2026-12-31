# nCore Makeup Extra – Changelog

## 0.7.99 – IMDb bar in grouped cover view

### Bug fix

- Long IMDb titles truncate earlier, leaving more room for the rating and action buttons.

## 0.7.98 – New Year greeting

### Improvement

- A Hungarian and English New Year greeting for signed-in users, from December 31, 2026 until midnight at the start of January 4, 2027, local time. It appears once per storage profile.

## 0.7.97 – Sports filtering and more reliable IMDb years

### Improvement

- The sports filter now recognizes Supercars releases.
- Desktop documentation now includes Hungarian and English legal, privacy, security and development information. The standalone userscript includes the full inherited MIT license notice.

### Bug fix

- If a cached IMDb year cannot be read, the blocklist still opens and the script tries to look up the year.

## 0.7.96 – More reliable saving and loading

### Bug fix

- If saving fails, toggles return to their last applied state. If only part of the blocklist can be saved, the script reports the error and keeps the draft.
- IMDb year lookups continue after an invalid response.
- Persistent settings and blocklist changes require the user to activate the relevant control.
- If loading more releases fails or times out, you can retry it.
- Theme detection and streaming pagination skip invalid links.
- The Direct links setting rewrites a link only when it has a valid HTTP or HTTPS destination.
- Automatic IMDb blocks are saved as a single rule even when the title spans multiple lines.

## 0.7.95 – More reliable settings and clearer hints

### Improvement

- Screen readers announce the hints for all eight toggles. The Direct links and streaming shortcut hints explain what the controls do.
- Messages about loading more torrent releases use consistent terminology. The filter is called “Release group” in both languages.

### Bug fix

- Blocklist edits use freshly read saved rules. If another tab changes the list during manual editing, the script warns about the conflict and keeps the draft.
- Toggles and update notifications fall back to defaults for invalid saved values. The script preserves malformed blocklist data and warns when it prevents edits from being saved.

## 0.7.94 – Targeted list refreshes and blocklist fixes

### Improvement

- Changing release filters, expanding or collapsing a group, or loading more releases reevaluates only that group. Row striping and visibility summaries still cover the whole list.
- Technical tags are computed only for groups with release filters. Filtering and blocklist matching reuse the normalized release name.
- An IMDb index supplies group data to the blocklist. When a year arrives, only the affected row is updated.
- Skip writes when the selected settings tab is unchanged and avoid scanning release titles again after the script updates them on the torrent details page.

### Bug fix

- Newly hidden releases without IMDb identifiers appear in the visual blocklist and can be restored there. The panel states when only manual rules are saved.

## 0.7.93 – Simpler MAKEUP controls

### Improvement

- The HU / EN button in the Layout heading switches languages with one click. The script detects the browser language on first use and remembers manual selections.
- All eight toggle settings have Hungarian and English hints.
- The optional Direct links setting unwraps none.st redirects to direct HTTP(S) URLs. It is off by default.
- The MAKEUP button has a new design in BruteCore, nDefault, nCold, and nSpring. BruteCore uses a graphite surface and a teal outline.
- The Ko-fi cup icon is centered. Its border shows a four-second light trail in the theme accent while the menu is open. Reduced motion disables the animation.

## 0.7.92 – Greasy Fork English localization

### Bug fix

- Synchronize the English name and description in the userscript metadata header for Greasy Fork.

## 0.7.91 – Keep the streaming menu open

### Improvement

- The MAKEUP menu stays open when you select a streaming provider and reopens after same-tab navigation. Click outside, scroll the page, press Escape, or select the MAKEUP button to close it.

## 0.7.90 – Support mobile view development

### Improvement

- The Ko-fi card heading and subtitle invite support for mobile view development.

## 0.7.89 – Hungarian and English interface

### New feature

- Choose Auto, HU or EN in the MAKEUP Interface tab. Automatic mode uses the browser language to select Hungarian or English.
- English release notes start with this release. The Hungarian changelog retains the full release history.
