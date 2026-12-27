# nCore Makeup Extra

A modern, customizable interface for nCore.

<p align="center"><a href="README.md" lang="hu">Magyar</a> · <strong>English</strong></p>

<p align="center">
  <a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/makeup.user.js"><img src="https://img.shields.io/badge/Install-Userscript-34713c?style=for-the-badge" alt="Install | Userscript"></a>
  <a href="https://ko-fi.com/archttila"><img src="https://img.shields.io/badge/Ko--fi-Support-ff5e5b?style=for-the-badge&amp;logo=ko-fi&amp;logoColor=white" alt="Ko-fi | Support"></a>
</p>

<p align="center">
  <img src="images/nme-en-filters-clean.png" alt="The MAKEUP settings Filters tab" width="328">
  <img src="images/nme-en-interface-clean.png" alt="The MAKEUP settings Interface tab" width="328">
  <br>
  <sub><i>The Makeup menu automatically adapts to the color scheme of the selected nCore theme.</i></sub>
</p>

<a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/fokep.png"><img src="images/fokep.png" alt="The nCore Makeup Extra torrent list with the Makeup menu open" width="840"></a>

<p align="center">
  <a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/csoportositott_keresesi_talalatok.png" title="Grouping"><img src="images/thumbs/csoportositott_keresesi_talalatok.png" alt="Grouping" width="195"></a>
  <a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/dinamikus_szurok.png" title="Filters"><img src="images/thumbs/dinamikus_szurok.png" alt="Filters" width="195"></a>
  <a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/tovabbi_kiadasok.png" title="Releases"><img src="images/thumbs/tovabbi_kiadasok.png" alt="Releases" width="195"></a>
  <a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/tiltolista.png" title="Blocklist"><img src="images/thumbs/tiltolista.png" alt="Blocklist" width="195"></a>
</p>
<p align="center"><sub>Grouping · Filters · Releases · Blocklist. Select a thumbnail to open the full-size image.</sub></p>

## About the project

**nCore Makeup Extra** is a free, open-source userscript for browsing nCore. IMDb-based grouping, release filters, and a choice of layouts make the torrent list easier to browse like a media catalog. Makeup adapts to supported themes and offers Hungarian and English interfaces alongside nCore’s usual features.

## Key features

- **IMDb-based grouping.** Movie and TV releases with the same IMDb ID appear under a shared cover. Load additional releases straight from the list.
- **Two layouts.** Switch between Cover view and Wide list, with full release names in both. Makeup also widens the layout on supported nCore pages.
- **Combinable release filters.** In Cover view, filter by season, episode, resolution, source, edition, dynamic range, or release group.
- **Custom blocklist.** Hide content by keyword or IMDb ID. The blocklist works in both Cover view and Wide list.
- **Optional content hiding.** Hide sports events, ads, and promotions. In Cover view you can also hide results without covers.
- **Streaming shortcuts.** The **What to watch?** buttons search nCore for releases from the selected streaming provider.
- **Updates in the Makeup menu.** Read the built-in changelog and choose whether to see update notifications.

## Supported themes

**nDefault · nCold · nSpring · Brutecore · Spookye · xMaS**

Makeup detects the selected theme automatically. Its menu and the interface elements it changes follow the theme’s color scheme. You may need to reload the page after switching themes.

## Language support

Makeup’s interface is fully available in Hungarian and English. Use the **Auto / HU / EN** selector in the **Interface** tab.

- **Auto** uses Hungarian when the browser language is Hungarian and English for other valid browser languages. If the browser language is missing or invalid, Makeup uses Hungarian.
- Select **HU** or **EN** to override automatic detection. The page reloads when the interface language changes.

The [Hungarian changelog](CHANGELOG.md) contains the full release history. The [English changelog](CHANGELOG.en.md) begins with the stable localization release.

## Installation

1. Install the [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/) browser extension.
2. In Chromium-based browsers, open `chrome://extensions`, go to **Details** for your extension, and enable **Allow User Scripts** if required. Older Chromium versions may require **Developer mode**.
3. Open the [stable userscript installer](https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/makeup.user.js) and confirm the installation in your extension.
4. Select a supported nCore theme.
5. Open or reload the nCore page.

If automatic userscript updates are enabled in your extension, the stable installation follows versions published on the `main` branch.

## Development roadmap

| Area | Status |
| --- | --- |
| Desktop userscript | Stable and actively maintained |
| Hungarian and English localization | Complete and available in the stable release |
| Cinema View | Separate experiment, currently paused |
| Mobile userscript | Independent development track |
| Browser extension | Separate experimental project |

## Feedback and support

Bug reports, feedback, and feature suggestions are welcome on [GitHub Issues](https://github.com/hajosattila/ncore-makeup-extra/issues).

If you find this free project useful, you can support development with a GitHub star or a [virtual coffee](https://ko-fi.com/archttila). Contributions also help with larger efforts such as the mobile interface.

## Original project and license

nCore Makeup Extra is an independent continuation of Victoare’s ncore-makeup userscript.

[Original project](https://github.com/Victoare/ncore-makeup) · [MIT license](LICENSE)

[Legal disclaimer](DISCLAIMER.en.md) · [Privacy](PRIVACY.en.md) · [Security](SECURITY.md) · [Third-party notices](THIRD_PARTY_NOTICES.md) · [Development transparency](TRANSPARENCY.en.md)
