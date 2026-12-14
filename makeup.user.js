// ==UserScript==
// @name         nCore Makeup Extra (mobil teszt)
// @namespace    https://github.com/hajosattila/ncore-makeup-extra
// @version      0.8.10
// @description  Userscript az nCore-hoz szélesebb felülettel, IMDb-alapú torrentcsoportosítással és kiadásszűrőkkel.
// @author       Archttila
// @license      MIT
// @match        https://ncore.pro/torrents.php*
// @match        https://ncore.pro/
// @match        https://ncore.pro/index.php*
// @match        https://ncore.pro/upload.php*
// @match        https://ncore.pro/requests.php*
// @match        https://ncore.pro/recommended.php*
// @match        https://ncore.pro/forum.php*
// @match        https://ncore.pro/wiki.php*
// @match        https://ncore.pro/users.php*
// @match        https://ncore.pro/helpdesk.php*
// @match        https://ncore.pro/profile.php*
// @match        https://ncore.pro/hitnrun.php*
// @match        https://ncore.pro/inbox.php*
// @match        https://ncore.pro/bookmarks.php*
// @match        https://ncore.pro/log.php*
// @downloadURL  https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/theme/mobile/makeup.user.js
// @updateURL    https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/theme/mobile/makeup.user.js
// @require      https://cdnjs.cloudflare.com/ajax/libs/jquery/4.0.0/jquery.min.js#sha256=OaVG6prZf4v69dPg6PhVattBXkcOWQB62pdZ3ORyrao=
// @grant        GM_info
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @connect      v3.sg.media-imdb.com
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  // Keep the userscript dependency separate from nCore's page-level jQuery.
  const $ = jQuery.noConflict(true);

  if (!document.getElementById('main_all')) return;

  const theme = [...document.querySelectorAll('link[rel~="stylesheet"][href]')]
    .map(({ href }) => new URL(href).pathname.match(/^\/styles\/(default|brutecore|ncold|nspring|spooky|xmas)\//i)?.[1]?.toLowerCase())
    .find(Boolean);

  const isSpooky = theme === 'spooky';
  const params = new URLSearchParams(location.search);
  const isTorrents = location.pathname === '/torrents.php';
  const isDetails = isTorrents && params.get('action') === 'details';
  const isForum = location.pathname === '/forum.php';
  const isRequests = location.pathname === '/requests.php';
  const utilityPages = ['/wiki.php', '/inbox.php', '/bookmarks.php', '/log.php', '/hitnrun.php', '/profile.php'];
  const spookySitePages = ['/', '/index.php', '/upload.php', '/recommended.php', '/helpdesk.php', '/users.php', ...utilityPages];
  if (isSpooky && !isTorrents && !isForum && !isRequests && !spookySitePages.includes(location.pathname)) return;

  const viewKey = 'torrentBrowserView';
  const migrationKey = 'torrentBrowserViewMigrated';
  const savedView = GM_getValue(viewKey, 'covers');
  let currentView = ['covers', 'list', 'original'].includes(savedView) ? savedView : 'covers';
  if (!GM_getValue(migrationKey, false)) {
    if (GM_getValue('makeupEnabled', true) === false) {
      currentView = 'original';
      GM_setValue(viewKey, currentView);
    }
    GM_setValue(migrationKey, true);
  }
  // Keep the mobile presentation independent from the stored desktop view.
  function mediaCategory(row) {
    return row.querySelector('a[href*="tipus="]')?.getAttribute('href')?.match(/[?&]tipus=([a-z0-9_]+)/i)?.[1] || '';
  }
  function isMediaCategory(category) {
    return /^(?:hd(?:ser)?|xvid(?:ser)?|dvd(?:ser|9)?)(?:_hun)?$/i.test(category);
  }
  const mobileEnabledKey = 'mobileLayoutEnabled';
  const mobileEnabled = GM_getValue(mobileEnabledKey, true) !== false;
  const nativeListing = isTorrents && !isDetails && document.querySelector('.box_torrent_all');
  const nativeRows = nativeListing ? [...nativeListing.querySelectorAll(':scope > .box_torrent')] : [];
  const mobileEligible = Boolean(theme && nativeListing && (nativeRows.length
    ? nativeRows.some(row => isMediaCategory(mediaCategory(row)))
    : !params.get('tipus') || isMediaCategory(params.get('tipus'))));
  const desktopView = currentView;
  if (mobileEligible && mobileEnabled && desktopView !== 'original') {
    let viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      viewport = document.createElement('meta');
      viewport.name = 'viewport';
      document.head.append(viewport);
    }
    viewport.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
    const mobileViewport = matchMedia('(max-width: 1023px)');
    if (desktopView === 'list') {
      if (mobileViewport.matches) currentView = 'covers';
      // Grouped and ungrouped desktop data models require a rebuild at this boundary.
      mobileViewport.addEventListener('change', () => location.reload());
    }
  }
  const originalView = currentView === 'original';
  const wideList = currentView === 'list';
  function viewCapabilities(view) {
    return {
      releaseFilters: view === 'covers',
      blocklist: view !== 'original',
      hideCoverless: view === 'covers',
      hideAds: true,
    };
  }
  const capabilities = viewCapabilities(currentView);
  const hideAdsKey = 'hideAdBanners';
  const hideCoverlessKey = 'hideCoverless';
  const blocklistEnabledKey = 'blocklistEnabled';
  const releaseFiltersKey = 'releaseFiltersEnabled';
  const savedHideAds = GM_getValue(hideAdsKey, false);
  const savedHideCoverless = GM_getValue(hideCoverlessKey, false);
  const savedBlocklist = GM_getValue(blocklistEnabledKey, true);
  const savedReleaseFilters = GM_getValue(releaseFiltersKey, true);
  const hideAds = savedHideAds && capabilities.hideAds;
  const hideCoverless = savedHideCoverless && capabilities.hideCoverless;
  const blocklistEnabled = savedBlocklist && capabilities.blocklist;
  const releaseFiltersEnabled = savedReleaseFilters && capabilities.releaseFilters;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'makeup-toggle';
  toggle.textContent = originalView ? 'Makeup nézet' : 'Eredeti nézet';
  toggle.classList.toggle('makeup-toggle-active', !originalView);
  toggle.addEventListener('click', () => {
    GM_setValue(viewKey, originalView ? 'covers' : 'original');
    location.reload();
  });

  const toggleStyle = document.createElement('style');
  document.body.classList.toggle('makeup-hide-ads', hideAds && Boolean(theme));
  if (hideAds && theme) {
    for (const link of document.querySelectorAll('#main_tartalom a.premium[href="premium.php"]')) {
      if (link.textContent.trim() === 'PRÉMIUM AKCIÓ, KLIKK!') {
        link.classList.add('makeup-premium-promo');
      }
    }
    for (const heading of document.querySelectorAll('#main_tartalom .fobox_all > .fobox_fej')) {
      if (heading.textContent.trim() === 'Friss hírek, kritikák') {
        heading.parentElement.classList.add('makeup-promoted-news');
      }
    }
  }
  toggleStyle.textContent = `
    .makeup-spooky .infocsik:has(> a[href="premium.php"]):has(> a[href="discord.php"]) {
      box-sizing: border-box;
      width: min(460px, 85vw);
      min-width: 0 !important;
      margin: 14px auto 0;
      font-size: 10px;
      line-height: 1.35;
    }
    .makeup-hide-ads :is(img[src^="https://nc-img.burst.sh/bimages/"], a.hessteg-ad, .makeup-promoted-news, .makeup-premium-promo),
    .makeup-hide-ads .infocsik:has(> a[href="premium.php"]):has(> a[href="discord.php"]),
    .makeup-hide-ads :is(#details1, #details2) > .fobox_tartalom
      :is(.fobox_tartalom > iframe, .fobox_tartalom > center > iframe:only-child):is([width="800"], [style*="width:800px"], [style*="width: 800px"]):is([height="100"], [style*="height:100px"], [style*="height: 100px"]),
    .makeup-hide-ads #pager_bottom a.premium[href="/shop"],
    .makeup-hide-ads #pager_top > .premium,
    .makeup-hide-ads #hessteg,
    .makeup-hide-ads #main_tartalom .banner:not(:is(.torrent_leiras, .hsz_jobb_comment) *),
    .makeup-hide-ads #main_tartalom :is(div, center):has(> .banner:only-child):not(:is(.torrent_leiras, .hsz_jobb_comment) *, .torrent_leiras, .hsz_jobb_comment, .fobox_tartalom, .fobox_all),
    .makeup-hide-ads #main_tartalom :has(> .banner:not(:is(.torrent_leiras, .hsz_jobb_comment) *)) + .hr_stuff,
    .makeup-hide-ads #main_tartalom .hr_stuff:has(+ * > .banner:not(:is(.torrent_leiras, .hsz_jobb_comment) *)) {
      display: none !important;
    }
    :is(#fej_fejlec, #fej_fejlec_bg):has(> :is(.makeup-toggle, .makeup-options)) {
      position: relative;
    }
    [data-makeup-options-theme="default"],
    [data-makeup-options-theme="ncold"],
    [data-makeup-options-theme="nspring"] {
      --makeup-options-button: linear-gradient(#535353, #393939);
      --makeup-options-hover: #555;
      --makeup-options-panel: #414141;
      --makeup-options-accent: #bb895b;
      --makeup-options-border: #8d8d8d;
    }
    [data-makeup-options-theme="ncold"] {
      --makeup-options-accent: #6aadd6;
    }
    [data-makeup-options-theme="nspring"] {
      --makeup-options-accent: #7bac70;
    }
    @font-face {
      font-family: Creepster;
      src: url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/fonts/creepster/Creepster-Regular.ttf") format("truetype");
      font-style: normal;
      font-weight: 400;
      font-display: swap;
    }
    [data-makeup-options-theme="spooky"] {
      --makeup-options-button: linear-gradient(#4c2615, #1a0d08);
      --makeup-options-hover: #57311d;
      --makeup-options-panel: #20120b;
      --makeup-options-accent: #d3874b;
      --makeup-options-border: #8d5437;
    }
    :is(#torrents1, #details1) > .fobox_fej:has(> .makeup-spooky-options) {
      position: relative;
    }
    :is(#torrents1, #details1) > .fobox_fej > .makeup-spooky-options {
      position: absolute;
      inset: 6px 24px auto auto;
      line-height: normal;
    }
    #infosav_extra:has(> .makeup-spooky-header-options) {
      position: relative;
    }
    #infosav_extra > .makeup-spooky-header-options {
      position: absolute;
      inset: calc(100% + 27px) calc(60px + var(--makeup-spooky-extra, 0px) * .066) auto auto;
      line-height: normal;
    }
    .makeup-spooky-header-options > .makeup-toggle {
      white-space: nowrap;
      padding: 1px 9px 2px;
      color: #2b150a;
      font: 400 14px/1.1 Creepster, Georgia, serif;
      letter-spacing: 0.4px;
      border: 1px solid #9c8058;
      border-radius: 24% 33% 29% 27% / 70% 55% 65% 50%;
      background: linear-gradient(172deg, #f1e4c3, #c8ae7f 66%, #967245);
      box-shadow: inset 0 0 0 1px #e6d5aa80, 0 1px 3px #100703;
      text-shadow: 0 1px #f4e3b781;
    }
    .makeup-spooky-header-options > .makeup-toggle:hover,
    .makeup-spooky-header-options > .makeup-toggle[aria-expanded="true"] {
      background: linear-gradient(172deg, #fff2d6, #ddc69b 66%, #ab8657);
    }
    [data-makeup-options-theme="xmas"] {
      --makeup-options-button: linear-gradient(#3c5639, #233b23);
      --makeup-options-hover: #425f3c;
      --makeup-options-panel: #253f26;
      --makeup-options-accent: #d3b076;
      --makeup-options-border: #64805e;
    }
    .makeup-toggle {
      box-sizing: border-box;
      padding: 3px 8px;
      border: 1px solid var(--makeup-options-border, #838383);
      border-radius: 3px;
      background: var(--makeup-options-button, #282828);
      color: #eee;
      font: 600 11px/1.3 sans-serif;
      cursor: pointer;
    }
    :is(#fej_fejlec, #fej_fejlec_bg) > :is(.makeup-toggle, .makeup-options) {
      position: absolute;
      right: 8px;
      bottom: 8px;
    }
    #fej_fejlec_bg > :is(.makeup-toggle, .makeup-options) {
      right: max(24px, calc((100% - 1160px) / 2 + 8px));
    }
    .makeup-toggle-active {
      border-color: var(--makeup-options-accent, #9abb74);
    }
    .makeup-toggle:hover {
      background: var(--makeup-options-hover, #444);
    }
    .makeup-options[data-makeup-options-theme="xmas"] > .makeup-toggle {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 9px;
      border-color: #d3b076;
      background: linear-gradient(#842b36, #551722);
      color: #fff3da;
      box-shadow: inset 0 0 0 1px #e8be6c26;
    }
    .makeup-options[data-makeup-options-theme="xmas"] > .makeup-toggle:hover {
      background: linear-gradient(#a23845, #71222e);
    }
    .makeup-xmas-gift {
      position: relative;
      display: block;
      width: 14px;
      height: 11px;
      margin-top: 4px;
      border-radius: 2px;
      background:
        linear-gradient(#f4d184, #dab069) center / 3px 100% no-repeat,
        linear-gradient(#fff0b0, #efc46e) center 3px / 100% 2px no-repeat,
        linear-gradient(#f06b68, #bd3d45);
    }
    .makeup-xmas-gift::before,
    .makeup-xmas-gift::after {
      content: '';
      position: absolute;
      inset-block-start: -4px;
      width: 4px;
      height: 3px;
      border: 1px solid #f4d184;
    }
    .makeup-xmas-gift::before {
      inset-inline-start: 1px;
      border-radius: 70% 70% 0 70%;
      transform: rotate(15deg);
    }
    .makeup-xmas-gift::after {
      inset-inline-end: 1px;
      border-radius: 70% 70% 70% 0;
      transform: rotate(-15deg);
    }
    .makeup-toggle:focus-visible {
      outline: 2px solid #eee;
      outline-offset: 2px;
    }
    .makeup-thanks-list summary {
      cursor: pointer;
      width: fit-content;
    }
    .makeup-thanks-list summary + div {
      margin-top: 6px;
    }
  `;
  toggleStyle.textContent += `
    .makeup-options {
      z-index: 20;
    }
    .infosav_c:has(#infosav_extra > .makeup-info-options) {
      display: flex;
      justify-content: space-between;
    }
    .infosav_c:has(#infosav_extra > .makeup-info-options) #infosav_adatok {
      width: auto;
      min-width: 0;
    }
    #infosav_extra:has(> .makeup-info-options) {
      display: flex;
      align-items: flex-start;
      flex-shrink: 0;
    }
    #infosav_extra > .makeup-info-options {
      position: relative;
      margin-inline-end: 5px;
    }
    .makeup-info-options > .makeup-toggle {
      white-space: nowrap;
      padding: 1px 6px;
    }
    .makeup-info-options[data-makeup-options-theme="brutecore"] > .makeup-toggle {
      margin-top: 5px;
    }
    .makeup-options-panel {
      position: absolute;
      inset: calc(100% + 5px) 0 auto auto;
      display: grid;
      grid-template-columns: minmax(0, 334px) minmax(0, 248px);
      align-items: start;
      gap: 8px;
      width: min(590px, calc(100vw - 24px));
      text-align: left;
      color: #eee;
      translate: var(--makeup-panel-offset, 0px) 0;
    }
    .makeup-options-panel[hidden] {
      display: none;
    }
    :is(.makeup-view-controls, .makeup-view-preview) {
      display: grid;
      align-content: start;
      gap: 8px;
      min-width: 0;
      padding: 12px;
      border: 1px solid var(--makeup-options-border, #838383);
      border-radius: 6px;
      background: var(--makeup-options-panel, #282828);
      font: 400 12px/1.45 system-ui, sans-serif;
    }
    .makeup-view-controls {
      grid-area: 1 / 2;
    }
    .makeup-view-preview {
      grid-area: 1 / 1;
    }
    .makeup-view-preview[hidden] {
      visibility: hidden;
    }
    .makeup-options-panel h2 {
      margin: 0;
      color: var(--makeup-options-accent, #b8d998);
      font-size: 11px;
      font-weight: 650;
      text-transform: uppercase;
    }
    .makeup-view-controls h2:not(:first-child),
    .makeup-other-section {
      margin-top: 5px;
      padding-top: 10px;
      border-top: 1px solid color-mix(in srgb, currentColor 20%, transparent);
    }
    .makeup-view-controls label,
    .makeup-view-choice {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .makeup-view-controls label {
      cursor: pointer;
    }
    .makeup-view-controls input[type="checkbox"] {
      margin: 0;
      accent-color: var(--makeup-options-accent, #9abb74);
    }
    .makeup-option-setting {
      position: relative;
    }
    .makeup-option-setting label:has(input:disabled) {
      color: color-mix(in srgb, currentColor 74%, var(--makeup-options-panel, #282828));
      cursor: default;
    }
    .makeup-option-setting input:disabled {
      opacity: .7;
    }
    .makeup-option-info {
      position: absolute;
      inset: 50% 0 auto auto;
      translate: 0 -50%;
      display: grid;
      place-items: center;
      width: 24px;
      height: 24px;
      padding: 0;
      border: 0;
      border-radius: 3px;
      background: none;
      color: color-mix(in srgb, currentColor 72%, var(--makeup-options-panel, #282828));
      cursor: help;
    }
    .makeup-option-info:focus-visible {
      outline: 1px solid var(--makeup-options-accent, currentColor);
    }
    .makeup-option-info svg {
      width: 13px;
      height: 13px;
    }
    .makeup-option-info[hidden] {
      display: none;
    }
    .makeup-option-tooltip {
      position: absolute;
      z-index: 1;
      inset: 100% 0 auto auto;
      width: max-content;
      max-width: 100%;
      box-sizing: border-box;
      visibility: hidden;
      padding: 6px 8px;
      border: 1px solid var(--makeup-options-border, currentColor);
      border-radius: 4px;
      background: var(--makeup-options-panel, #282828);
      font-size: 11px;
      pointer-events: none;
    }
    .makeup-option-info:is(:focus-visible, [aria-expanded="true"]) + .makeup-option-tooltip {
      visibility: visible;
    }
    @media (hover: hover) {
      .makeup-option-info:hover + .makeup-option-tooltip {
        visibility: visible;
      }
    }
    .makeup-view-choices {
      display: grid;
      gap: 4px;
    }
    .makeup-options-panel .makeup-view-choice {
      min-height: 28px;
      padding: 4px 8px;
      border-color: transparent;
      border-radius: 4px;
      background: transparent;
      font: inherit;
      text-align: left;
    }
    @media (any-pointer: coarse) {
      .makeup-view-choices {
        gap: 8px;
      }
      .makeup-options-panel .makeup-view-choice {
        min-height: 34px;
        padding: 6px 8px;
      }
    }
    .makeup-options-panel .makeup-view-choice:is(:hover, :focus-visible) {
      background: color-mix(in srgb, var(--makeup-options-accent, #9abb74) 17%, transparent);
    }
    .makeup-options-panel .makeup-view-choice[aria-pressed="true"] {
      border-color: var(--makeup-options-accent, #9abb74);
      background: color-mix(in srgb, var(--makeup-options-accent, #9abb74) 13%, transparent);
    }
    .makeup-options-panel svg {
      width: 14px;
      height: 14px;
      flex: none;
    }
    .makeup-view-choice .makeup-view-arrow {
      margin-inline-start: auto;
      opacity: .7;
      rotate: 180deg;
    }
    .makeup-other-section {
      --makeup-footer-accent: var(--makeup-options-accent, #9abb74);
      display: grid;
      gap: 7px;
    }
    .makeup-other-meta,
    .makeup-other-links {
      display: flex;
      align-items: center;
    }
    .makeup-other-meta {
      justify-content: space-between;
      gap: 4px;
    }
    .makeup-other-name {
      font-size: 12px;
      font-weight: 550;
    }
    .makeup-other-version {
      font-size: 11px;
      font-weight: 400;
      opacity: .7;
      white-space: nowrap;
    }
    .makeup-other-section a {
      color: inherit;
      text-decoration: none;
    }
    .makeup-other-links {
      gap: 2px;
    }
    .makeup-other-links a {
      display: grid;
      place-items: center;
      width: 28px;
      height: 28px;
      border-radius: 4px;
    }
    .makeup-other-links a:is(:hover, :focus-visible, :active) {
      background: color-mix(in srgb, var(--makeup-footer-accent) 15%, transparent);
    }
    .makeup-other-section a:focus-visible {
      outline: 1px solid var(--makeup-footer-accent);
      outline-offset: 2px;
    }
    .makeup-options-panel .makeup-other-link {
      box-sizing: border-box;
      display: grid;
      grid-template-columns: 20px minmax(0, 1fr) 12px;
      align-items: center;
      gap: 8px;
      width: 100%;
      padding: 8px;
      border: 1px solid color-mix(in srgb, var(--makeup-footer-accent) 24%, transparent);
      border-radius: 4px;
      background: color-mix(in srgb, var(--makeup-footer-accent) 6%, var(--makeup-options-panel, #282828));
      text-align: left;
    }
    .makeup-other-link:is(:hover, :focus-visible, :active) {
      background: color-mix(in srgb, var(--makeup-footer-accent) 13%, var(--makeup-options-panel, #282828));
    }
    .makeup-other-cup,
    .makeup-other-open {
      display: grid;
      place-items: center;
    }
    .makeup-other-link .makeup-other-cup svg {
      width: 20px;
      height: 20px;
      color: var(--makeup-footer-accent);
    }
    .makeup-other-link .makeup-other-open svg {
      width: 12px;
      height: 12px;
      opacity: .65;
    }
    .makeup-other-support-text {
      display: grid;
      gap: 1px;
      font-size: 12px;
      font-weight: 500;
    }
    .makeup-other-support-text small {
      font-size: 11px;
      font-weight: 400;
      opacity: .75;
    }
    .makeup-support-dialog {
      box-sizing: border-box;
      width: min(440px, calc(100vw - 24px));
      max-height: calc(100dvh - 24px);
      padding: 12px;
      color: #eee;
      background: var(--makeup-options-panel, #282828);
      border: 1px solid var(--makeup-options-border, #838383);
      border-radius: 6px;
      font: 400 12px/1.45 system-ui, sans-serif;
    }
    .makeup-support-dialog::backdrop {
      background: #0008;
    }
    .makeup-support-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }
    .makeup-support-header h2 {
      margin: 0;
      font-size: 15px;
    }
    .makeup-support-dialog a {
      display: block;
      margin-top: 8px;
      color: inherit;
      font-size: 11px;
      text-decoration: underline;
    }
    .makeup-support-dialog iframe {
      display: block;
      width: 100%;
      height: min(640px, calc(100dvh - 120px));
      margin-top: 8px;
      border: 0;
      border-radius: 4px;
      background: #fff;
    }
    .makeup-view-preview h3,
    .makeup-view-preview p {
      margin: 0;
    }
    .makeup-view-preview h3 {
      font-size: 13px;
    }
    .makeup-view-preview p {
      opacity: .85;
    }
    .makeup-preview-diagram {
      display: grid;
      gap: 8px;
      padding: 8px;
      border-radius: 6px;
      background: #0004;
    }
    .makeup-preview-group {
      display: grid;
      grid-template-columns: 58px minmax(0, 1fr);
      gap: 10px;
      padding: 7px;
      border-radius: 5px;
      background: #fff1;
    }
    .makeup-options-panel .makeup-preview-poster {
      width: 100%;
      height: auto;
      align-self: stretch;
      border-radius: 3px;
      color: var(--makeup-options-accent, #9abb74);
    }
    .makeup-preview-group:nth-child(even) .makeup-preview-poster {
      color: color-mix(in srgb, var(--makeup-options-accent, #9abb74) 55%, #c28063);
    }
    .makeup-preview-releases {
      display: grid;
      gap: 3px;
      margin-top: 5px;
    }
    .makeup-preview-releases span,
    .makeup-preview-cell {
      display: block;
      overflow: hidden;
      padding: 3px 4px;
      border-radius: 2px;
      background: #fff1;
      font-size: 10px;
      text-overflow: ellipsis;
    }
    .makeup-preview-table {
      --makeup-preview-accent: var(--makeup-options-accent, #9abb74);
      display: grid;
      grid-template-columns: minmax(0, 1fr) repeat(2, max-content);
      gap: 5px 3px;
      padding-block: 3px 8px;
      align-content: start;
    }
    .makeup-preview-table[data-view="original"] {
      width: 71%;
      margin-inline: auto;
    }
    .makeup-preview-table .makeup-preview-cell {
      padding: 5px 6px;
      white-space: nowrap;
    }
    .makeup-preview-table[data-view="list"] .makeup-preview-cell:not(.makeup-preview-value) {
      white-space: normal;
      overflow-wrap: anywhere;
    }
    .makeup-preview-table .makeup-preview-header {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: subgrid;
      border-radius: 2px;
      background: color-mix(in srgb, var(--makeup-preview-accent) 18%, transparent);
    }
    .makeup-preview-table .makeup-preview-column {
      background: transparent;
      font-weight: 600;
    }
    .makeup-preview-table .makeup-preview-value {
      text-align: center;
      font-variant-numeric: tabular-nums;
    }
    .makeup-preview-ruler {
      grid-column: 1;
      align-self: start;
      margin: 9px 4px 0;
      color: var(--makeup-preview-accent);
      text-align: center;
      font-size: 10px;
      line-height: 1.3;
    }
    .makeup-preview-table[data-view="original"] .makeup-preview-ruler {
      color: inherit;
      opacity: .7;
    }
    .makeup-preview-ruler-line {
      position: relative;
      display: block;
      margin-bottom: 7px;
      border-top: 1px solid currentColor;
    }
    .makeup-preview-ruler-line::before,
    .makeup-preview-ruler-line::after {
      position: absolute;
      top: -4px;
      width: 6px;
      height: 6px;
      border-top: 1px solid currentColor;
      border-inline-start: 1px solid currentColor;
      content: '';
    }
    .makeup-preview-ruler-line::before {
      inset-inline-start: 0;
      rotate: -45deg;
    }
    .makeup-preview-ruler-line::after {
      inset-inline-end: 0;
      rotate: 135deg;
    }
    .makeup-preview-features {
      display: grid;
      gap: 5px;
      margin: 2px 0 4px;
      padding: 0;
      list-style: none;
      color: color-mix(in srgb, var(--makeup-options-accent, #9abb74) 55%, currentColor);
      font-size: 11px;
    }
    .makeup-preview-features[data-view="original"] {
      color: inherit;
      opacity: .7;
    }
    .makeup-preview-features li {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .makeup-options-panel .makeup-preview-features svg {
      width: 12px;
      height: 12px;
    }
    @media (max-width: 620px) {
      .makeup-options-panel {
        width: min(340px, calc(100vw - 24px));
        grid-template-columns: minmax(0, 1fr);
      }
      :is(.makeup-view-controls, .makeup-view-preview) {
        grid-area: auto;
      }
      .makeup-view-choice .makeup-view-arrow {
        rotate: 90deg;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      :is(.makeup-options-panel, .makeup-blocklist-panel, .makeup-view-preview):not([hidden]) {
        animation: makeup-open-panel 180ms ease-out;
      }
    }
    @keyframes makeup-open-panel {
      from { clip-path: inset(0 0 100%); opacity: 0; }
      to { clip-path: inset(0); opacity: 1; }
    }
  `;
  document.head.append(toggleStyle);
  const banner = document.getElementById('fej_fejlec');
  const header = theme === 'brutecore'
    ? document.getElementById('fej_fejlec_bg') || banner
    : banner;
  const spookyHeading = isSpooky && document.querySelector(isDetails ? '#details1 > .fobox_fej' : '#torrents1 > .fobox_fej');
  const infoBar = document.getElementById('infosav_extra');
  let headerControl = toggle;
  if (theme) {
    const options = document.createElement('div');
    options.className = 'makeup-options';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'makeup-toggle';
    trigger.classList.toggle('makeup-toggle-active', !originalView);
    trigger.textContent = 'Makeup';
    if (theme === 'xmas') {
      const gift = document.createElement('span');
      gift.className = 'makeup-xmas-gift';
      gift.setAttribute('aria-hidden', 'true');
      trigger.prepend(gift);
    }
    trigger.setAttribute('aria-controls', 'makeup-options-panel');
    const panel = document.createElement('div');
    panel.className = 'makeup-options-panel';
    panel.id = 'makeup-options-panel';
    const preview = document.createElement('section');
    preview.className = 'makeup-view-preview';
    preview.setAttribute('aria-label', 'Nézet előnézete');
    function fitPanel() {
      panel.style.removeProperty('--makeup-panel-offset');
      const bounds = panel.getBoundingClientRect();
      const offset = Math.max(8 - bounds.left, 0) - Math.max(bounds.right + 8 - document.documentElement.clientWidth, 0);
      panel.style.setProperty('--makeup-panel-offset', offset + 'px');
    }
    function setOpen(open) {
      trigger.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      resetViewPreview();
      if (open) fitPanel();
    }
    window.addEventListener('resize', () => {
      if (!panel.hidden) fitPanel();
    });
    trigger.addEventListener('click', () => setOpen(panel.hidden));
    options.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || panel.hidden) return;
      setOpen(false);
      trigger.focus();
    });
    document.addEventListener('click', event => {
      if (!options.contains(event.target)) setOpen(false);
    });
    const controls = document.createElement('section');
    controls.className = 'makeup-view-controls';
    function resetViewPreview() {
      preview.hidden = true;
      updateSettingAvailability(currentView);
    }
    function hidePreviewOutsideViews(event) {
      if (!event.target.closest('.makeup-view-choice')) resetViewPreview();
    }
    controls.addEventListener('pointerover', hidePreviewOutsideViews);
    controls.addEventListener('focusin', hidePreviewOutsideViews);
    const viewHeading = document.createElement('h2');
    viewHeading.textContent = 'Elrendezés';
    controls.append(viewHeading);
    const views = [
      ['covers', 'Borítós nézet', 'A torrentlista borítókkal jelenik meg. Az aloldalakon a Makeup szélesített elrendezése aktív.', '<rect x="3" y="3" width="7" height="7"/><path d="M13 4h8m-8 4h8M3 15h18M3 20h18"/>'],
      ['list', 'Széles lista', 'A torrentlista tömör, széles listaként jelenik meg. Az aloldalakon a Makeup elrendezése aktív.', '<path d="M7 5h14M7 12h14M7 19h14M3 5h1M3 12h1m-1 7h1"/>'],
      ['original', 'Eredeti nézet', 'Az nCore eredeti elrendezése a torrentlistán és az aloldalakon. A Makeup menü és a reklámelrejtés továbbra is elérhető.', '<path d="M3 4h18v16H3zM3 9h18M14 9v11M3 14h18"/>'],
    ];
    const sampleGroups = [
      ['Film címe (2026)', '2160p UHD BluRay REMUX', '1080p BluRay x264', '1080p WEB-DL H.264'],
      ['Sorozat címe (2025)', 'S01E03 1080p WEB-DL', 'S01E02 1080p WEB-DL', 'S01E01 1080p WEB-DL'],
    ];
    const sampleRows = [
      ['Interstellar.2014.2160p.UHD.REMUX', '12. 12.', '62 GiB'],
      ['Alien.1979.1080p.BluRay.x264.DTS', '12. 12.', '8 GiB'],
      ['The.Last.of.Us.S01E03.1080p.WEB-DL.DDP5.1.Atmos.H.264.HuN', '12. 12.', '3 GiB'],
    ];
    const poster = '<svg class="makeup-preview-poster" viewBox="0 0 58 86" aria-hidden="true"><rect width="58" height="86" fill="currentColor" opacity=".34"/><circle cx="29" cy="27" r="13" fill="currentColor" opacity=".83"/><path d="M0 70l24-33 34 39v10H0z" fill="#171c1e" opacity=".85"/></svg>';
    const icon = path => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' + path + '</svg>';
    function showPreview([key, title, description]) {
      updateSettingAvailability(key);
      // The preview contains only the static example data defined above.
      const content = key === 'covers'
        ? sampleGroups.map(([name, ...releases]) => `<div class="makeup-preview-group">${poster}<div><strong>${name}</strong><div class="makeup-preview-releases">${releases.map(release => `<span>${release}</span>`).join('')}</div></div></div>`).join('')
        : renderListPreview(key);
      const features = key === 'list'
        ? `<ul class="makeup-preview-features"><li>${icon('<circle cx="12" cy="12" r="8"/><path d="m8 12 3 3 5-6"/>')}Teljes release-nevek</li><li>${icon('<path d="M3 6h18M3 11h13a3 3 0 0 1 0 6h-4m3-3-3 3 3 3M3 17h5"/>')}Automatikus sortörés</li></ul>`
        : key === 'original' ? '<ul class="makeup-preview-features" data-view="original"><li><span aria-hidden="true">…</span> Csonkolt release-nevek</li></ul>' : '';
      preview.innerHTML = `<h2>Előnézet</h2><h3>${title}</h3><div class="makeup-preview-diagram" aria-hidden="true">${content}</div>${features}<p>${description}</p>`;
      preview.hidden = false;
    }
    function renderListPreview(key) {
      const headings = ['Név', 'Feltöltve', 'Méret'].map((cell, column) =>
        `<span class="makeup-preview-cell makeup-preview-column${column ? ' makeup-preview-value' : ''}">${cell}</span>`
      ).join('');
      const rows = sampleRows.map(cells => cells.map((cell, column) =>
        `<span class="makeup-preview-cell${column ? ' makeup-preview-value' : ''}">${cell}</span>`
      ).join('')).join('');
      const ruler = key === 'original' ? 'Keskeny névoszlop' : 'Kibővített névoszlop';
      return `<div class="makeup-preview-table" data-view="${key}">
        <div class="makeup-preview-header">${headings}</div>${rows}
        <div class="makeup-preview-ruler"><span class="makeup-preview-ruler-line"></span>${ruler}</div>
      </div>`;
    }
    const menuRestoreKey = 'ncore-makeup-menu-restore:' + location.pathname + location.search;
    let restoreControl;
    try {
      restoreControl = sessionStorage.getItem(menuRestoreKey);
      sessionStorage.removeItem(menuRestoreKey);
    } catch {
      // The menu still works when the browser blocks session storage.
    }
    const isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';

    function reloadWithMenu(controlKey) {
      try {
        sessionStorage.setItem(menuRestoreKey, controlKey);
      } catch {
        // Reload even if the menu state cannot be restored.
      }
      location.reload();
    }

    function restoreMenu(controlKey, control) {
      if (!isReload || controlKey !== restoreControl) return;
      requestAnimationFrame(() => {
        if (!panel.isConnected) return;
        setOpen(true);
        panel.getAnimations().forEach(animation => animation.finish());
        control.focus({ preventScroll: true });
      });
    }

    const choices = document.createElement('div');
    choices.className = 'makeup-view-choices';
    for (const view of views) {
      const [key, title, , symbol] = view;
      const choice = document.createElement('button');
      choice.type = 'button';
      choice.className = 'makeup-toggle makeup-view-choice';
      choice.innerHTML = icon(symbol) + '<span>' + title + '</span><span class="makeup-view-arrow" aria-hidden="true">›</span>';
      choice.setAttribute('aria-pressed', String(currentView === key));
      choice.addEventListener('pointerenter', () => showPreview(view));
      choice.addEventListener('focus', () => showPreview(view));
      choice.addEventListener('click', () => {
        if (currentView === key) return;
        GM_setValue(viewKey, key);
        reloadWithMenu('view:' + key);
      });
      restoreMenu('view:' + key, choice);
      choices.append(choice);
    }
    choices.addEventListener('pointerleave', resetViewPreview);
    choices.addEventListener('keydown', event => {
      if (event.key === 'Tab') resetViewPreview();
    });
    choices.addEventListener('focusout', event => {
      if (!choices.contains(event.relatedTarget)) resetViewPreview();
    });
    controls.append(choices);
    if (mobileEligible) {
      const row = document.createElement('div');
      row.className = 'makeup-option-setting makeup-mobile-preference';
      const field = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = mobileEnabled;
      input.addEventListener('change', () => {
        GM_setValue(mobileEnabledKey, input.checked);
        reloadWithMenu('mobile:enabled');
      });
      field.append(input, 'Mobilnézet engedélyezése');
      row.append(field);
      controls.append(row);
      restoreMenu('mobile:enabled', input);
    }
    const settingsHeading = document.createElement('h2');
    settingsHeading.textContent = 'Beállítások';
    controls.append(settingsHeading);
    const infoIcon = icon('<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v1"/>');
    const unavailableText = 'Ebben a nézetben nem elérhető. A korábbi beállítás megmarad.';
    const settingRows = [];
    const settings = [
      ['Kiadásszűrők engedélyezése', savedReleaseFilters, releaseFiltersKey, 'releaseFilters'],
      ['Tiltólista engedélyezése', savedBlocklist, blocklistEnabledKey, 'blocklist'],
      ['Borító nélküli találatok elrejtése', savedHideCoverless, hideCoverlessKey, 'hideCoverless'],
      ['Reklámok és felhívások elrejtése', savedHideAds, hideAdsKey, 'hideAds'],
    ];
    for (const [label, checked, key, capability] of settings) {
      const row = document.createElement('div');
      row.className = 'makeup-option-setting';
      const field = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = checked;
      input.addEventListener('change', () => {
        if (input.disabled || !capabilities[capability]) return;
        GM_setValue(key, input.checked);
        reloadWithMenu('setting:' + key);
      });
      restoreMenu('setting:' + key, input);
      field.append(input, label);
      row.append(field);
      const info = document.createElement('button');
      const tooltip = document.createElement('span');
      tooltip.id = 'makeup-option-info-' + key;
      tooltip.className = 'makeup-option-tooltip';
      tooltip.setAttribute('role', 'tooltip');
      tooltip.textContent = unavailableText;
      info.type = 'button';
      info.className = 'makeup-option-info';
      info.setAttribute('aria-label', 'Információ – ' + label);
      info.setAttribute('aria-describedby', tooltip.id);
      info.setAttribute('aria-expanded', 'false');
      info.innerHTML = infoIcon;
      info.addEventListener('click', () => {
        info.setAttribute('aria-expanded', String(info.getAttribute('aria-expanded') !== 'true'));
      });
      info.addEventListener('blur', () => info.setAttribute('aria-expanded', 'false'));
      row.append(info, tooltip);
      settingRows.push({ input, info, tooltip, capability });
      controls.append(row);
    }
    function updateSettingAvailability(view) {
      const available = viewCapabilities(view);
      for (const { input, info, tooltip, capability } of settingRows) {
        input.disabled = available[capability] === false;
        info.hidden = tooltip.hidden = !input.disabled;
      }
    }
    setOpen(false);
    const support = document.createElement('a');
    support.className = 'makeup-other-link';
    support.href = 'https://ko-fi.com/archttila';
    support.target = '_blank';
    support.rel = 'noopener noreferrer';
    support.innerHTML = '<span class="makeup-other-cup">' +
      icon('<path d="M4 8h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM16 9h2a2 2 0 0 1 0 4h-2M3 21h15M8 3v3m4-3v3"/>') +
      '</span><span class="makeup-other-support-text"><span>Meghívsz egy kávéra?</span><small>Mobilnézet támogatása</small></span>' +
      '<span class="makeup-other-open">' + icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18m-12 5h6"/>') + '</span>';
    support.setAttribute('aria-haspopup', 'dialog');
    support.addEventListener('click', event => {
      if (!event.isTrusted) {
        event.preventDefault();
        return;
      }
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !HTMLDialogElement.prototype.showModal) return;
      event.preventDefault();
      setOpen(false);
      const dialog = document.createElement('dialog');
      dialog.className = 'makeup-support-dialog';
      dialog.dataset.makeupOptionsTheme = theme;
      dialog.setAttribute('aria-labelledby', 'makeup-support-title');
      dialog.innerHTML = '<div class="makeup-support-header"><h2 id="makeup-support-title">Fejlesztés támogatása</h2><form method="dialog"><button class="makeup-toggle" autofocus>Bezárás</button></form></div>';
      const directLink = support.cloneNode(false);
      directLink.removeAttribute('aria-haspopup');
      directLink.removeAttribute('class');
      directLink.textContent = 'Megnyitás a Ko-fi oldalán';
      const frame = document.createElement('iframe');
      frame.title = 'Ko-fi támogatási űrlap';
      frame.referrerPolicy = 'no-referrer';
      frame.src = support.href + '/?hidefeed=true&widget=true&embed=true';
      dialog.append(frame, directLink);
      let pointerStartedOnBackdrop = false;
      const isBackdrop = event => {
        if (event.target !== dialog) return false;
        const bounds = dialog.getBoundingClientRect();
        return event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom;
      };
      dialog.addEventListener('pointerdown', event => {
        pointerStartedOnBackdrop = isBackdrop(event);
      });
      dialog.addEventListener('click', event => {
        if (pointerStartedOnBackdrop && isBackdrop(event)) dialog.close();
      });
      dialog.addEventListener('close', () => {
        dialog.remove();
        trigger.focus();
      }, { once: true });
      document.body.append(dialog);
      dialog.showModal();
    });
    const otherSection = document.createElement('section');
    otherSection.className = 'makeup-other-section';
    otherSection.setAttribute('aria-label', 'Makeup Extra');
    const projectUrl = 'https://github.com/hajosattila/ncore-makeup-extra';
    const github = document.createElement('a');
    github.href = projectUrl;
    github.target = support.target;
    github.rel = support.rel;
    github.title = 'GitHub';
    github.setAttribute('aria-label', github.title);
    github.innerHTML = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.93-.89-1.18-.89-1.18-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.35-1.01.08-2.11 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.43 1.1.16 1.91.08 2.11.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48v2.21c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"/></svg>';

    const changelog = document.createElement('a');
    changelog.href = projectUrl + '/blob/main/CHANGELOG.md';
    changelog.target = support.target;
    changelog.rel = support.rel;
    changelog.title = 'Changelog';
    changelog.setAttribute('aria-label', changelog.title);
    changelog.innerHTML = icon('<path d="M3 12a9 9 0 1 1 2.65 6.36M3 6v6h6m3-5v5l3 2"/>');
    const otherLinks = document.createElement('div');
    otherLinks.className = 'makeup-other-links';
    otherLinks.append(changelog, github);

    const project = document.createElement('span');
    project.className = 'makeup-other-name';
    project.textContent = 'Makeup Extra';
    const version = typeof GM_info !== 'undefined' && GM_info.script?.version;
    if (version) {
      const versionLabel = document.createElement('span');
      versionLabel.className = 'makeup-other-version';
      versionLabel.textContent = 'v' + version;
      project.append(' ', versionLabel);
    }
    const meta = document.createElement('div');
    meta.className = 'makeup-other-meta';
    meta.append(project, otherLinks);
    otherSection.append(meta, support);
    controls.append(otherSection);
    panel.append(controls, preview);
    options.append(trigger, panel);
    headerControl = options;
  }
  if (theme) headerControl.dataset.makeupOptionsTheme = theme;
  if (isSpooky && infoBar) {
    headerControl.classList.add('makeup-spooky-header-options');
    infoBar.append(headerControl);
  } else if (spookyHeading) {
    headerControl.classList.add('makeup-spooky-options');
    spookyHeading.append(headerControl);
  } else if (infoBar && theme === 'brutecore') {
    headerControl.classList.add('makeup-info-options');
    infoBar.prepend(headerControl);
  } else if (header) {
    header.append(headerControl);
  } else {
    document.getElementById('main_all').prepend(headerControl);
  }

  if (!infoBar && originalView && theme === 'brutecore' && header) {
    const content = document.getElementById('main_tartalom') || document.getElementById('main_all');
    const alignOptions = () => {
      const headerRight = header.getBoundingClientRect().right;
      const contentRight = content.getBoundingClientRect().right;
      headerControl.style.right = Math.max(8, headerRight - contentRight + 8) + 'px';
    };
    const observer = new ResizeObserver(alignOptions);
    observer.observe(header);
    observer.observe(content);
    window.addEventListener('resize', alignOptions);
    alignOptions();
  }

  const isDefaultTheme = theme === 'default' || theme === 'ncold' || theme === 'nspring' || theme === 'xmas';

  if (originalView) return;
  if (isDetails) collapseThankYouList();
  if (!theme) return;

  const $list = isTorrents ? $('.box_torrent_all').first() : $();
  const $originalRows = $list.children('.box_torrent');

  const detailLink = 'a[href*="torrents.php?action=details"][title]';

  document.body.classList.add(isSpooky ? 'makeup-spooky' : 'makeup-wide');
  if (location.pathname === '/helpdesk.php') document.body.classList.add('makeup-helpdesk');
  if (location.pathname === '/profile.php') document.body.classList.add('makeup-profile');
  if (isDetails) document.body.classList.add('makeup-details');
  else if ($originalRows.length) document.body.classList.add('makeup-list');
  else document.body.classList.add('makeup-site-page');
  if (theme === 'xmas') document.body.classList.add('makeup-xmas');
  if (theme === 'brutecore') document.body.classList.add('makeup-brutecore');
  if (isDefaultTheme) document.body.classList.add('makeup-default');
  if (isSpooky && spookySitePages.includes(location.pathname)) document.body.classList.add('makeup-spooky-site');
  if (isSpooky && isRequests) document.body.classList.add('makeup-spooky-requests');
  if (isDefaultTheme || isSpooky) {
    if (isForum) document.body.classList.add('makeup-forum');
    if (isRequests && params.get('action') === 'details') {
      document.body.classList.add('makeup-request-details');
    }
  }

  if (location.pathname === '/upload.php') document.body.classList.add('makeup-upload');
  if (isDefaultTheme && (isTorrents && !isDetails || utilityPages.includes(location.pathname) ||
      ['/helpdesk.php', '/users.php', '/upload.php'].includes(location.pathname))) {
    document.body.classList.add('makeup-native-footer-height');
  }
  if ((isDefaultTheme || isSpooky || theme === 'brutecore') && utilityPages.includes(location.pathname)) {
    document.body.dataset.makeupUtilityPage = location.pathname.slice(1, -4);
  }

  const style = document.createElement('style');
  style.textContent = `
    [data-makeup-utility-page="wiki"] #wiki_left {
      box-sizing: border-box;
      width: calc(100% - min(25%, 220px) - 20px);
    }
    [data-makeup-utility-page="wiki"] #wiki_right {
      width: min(25%, 220px);
    }
    [data-makeup-utility-page="wiki"] #wiki_right input {
      max-width: 100%;
    }
    [data-makeup-utility-page="inbox"] :is(.pmlist, .no_pm, .pm_jobb, .pm_header_control, .pm_korabbi, .pm_also, .pm_header_sepa, .pm_sepa, .pm_reply_sepa, .reply_sepa, .reply_textarea) {
      box-sizing: border-box;
      width: stretch;
      max-width: 100%;
    }
    [data-makeup-utility-page="inbox"] .pmlist:has(> .pmlist_three) {
      display: grid;
      grid-template-columns: minmax(0, 80px) minmax(0, 130px) minmax(0, 1fr);
      gap: 8px;
      height: auto;
      min-height: 40px;
    }
    [data-makeup-utility-page="inbox"] .pmlist > :is(.pmlist_one, .pmlist_two, .pmlist_three) {
      width: auto;
      height: auto;
      margin-inline: 0;
      overflow-wrap: anywhere;
    }
    [data-makeup-utility-page="bookmarks"] #profil_left4 {
      width: calc(100% - min(25%, 200px) - 25px);
    }
    [data-makeup-utility-page="bookmarks"] #profil_right3 {
      width: min(25%, 200px);
    }
    [data-makeup-utility-page="bookmarks"] :is(#profil_left4, #profil_right3)
        :is(.userbox_fej, .userbox_fej2, .userbox_fej_mini, .userbox_fej_mini2, .lista_mini_fej) {
      background-repeat: no-repeat;
      background-size: 100% 100%;
    }
    [data-makeup-utility-page="bookmarks"] table:has(> :is(tbody, thead) > tr > .bookmark_1) {
      width: 100%;
    }
    [data-makeup-utility-page="bookmarks"] tr:has(> .bookmark_1) > td:nth-child(-n+2):has(~ .bookmark_1) {
      width: 1%;
      padding-inline: 8px;
      white-space: nowrap;
    }
    [data-makeup-utility-page="bookmarks"] .bookmark_1 {
      width: auto;
    }
    [data-makeup-utility-page="bookmarks"] .bookmark_2 {
      width: clamp(94px, 14vw, 148px);
    }
    [data-makeup-utility-page="bookmarks"] #profil_right3 input {
      box-sizing: border-box;
      max-width: 100%;
    }
    [data-makeup-utility-page="bookmarks"] .bookmark_1 .bookmark_name {
      max-width: calc(100% - 44px);
    }
    [data-makeup-utility-page="bookmarks"] .bookmark_1 :is(a, nobr, .bookmark_name_txt),
    [data-makeup-utility-page="log"] :is(table#log, table:has(> tbody > #log_head), table:has(> tbody#log)) td:last-child {
      overflow-wrap: anywhere;
      white-space: normal;
    }
    [data-makeup-utility-page="log"] :is(table#log, table:has(> tbody > #log_head), table:has(> tbody#log)) {
      width: 100% !important;
    }
    [data-makeup-utility-page="profile"] #profil_right :is(.baratok_block, .baratok_block_jelolt) {
      box-sizing: border-box;
      width: calc(50% - 8px);
    }
    .makeup-spooky[data-makeup-utility-page="profile"] #profil_right :is(.baratok_block, .baratok_block_jelolt) {
      width: calc(50% - 10px);
    }
    [data-makeup-utility-page="profile"] #profil_right .baratok_center {
      width: calc(100% - 70px);
      overflow-wrap: anywhere;
    }
    .makeup-brutecore[data-makeup-utility-page="profile"] #profil_right :is(.baratok_block, .baratok_block_jelolt) {
      position: relative;
      width: calc(50% - 20px);
    }
    .makeup-brutecore[data-makeup-utility-page="profile"] #profil_right .baratok_center {
      box-sizing: border-box;
      width: calc(100% - 60px);
      height: auto;
      min-height: 80px;
    }
    .makeup-brutecore[data-makeup-utility-page="profile"] #profil_right :is(.baratok_block, .baratok_block_jelolt):has(.baratok_add, .baratok_del) .baratok_center {
      padding-inline-end: 26px;
    }
    .makeup-brutecore[data-makeup-utility-page="profile"] #profil_right :is(.baratok_add, .baratok_del) {
      inset: 7px 5px auto auto;
      margin: 0;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-container] {
      box-sizing: border-box;
      width: 100% !important;
      max-width: 100% !important;
    }
    .makeup-spooky[data-makeup-utility-page="hitnrun"] .hnr_torrents[data-makeup-hnr-container]:has(> [data-makeup-hnr-columns="entry"]) {
      position: relative;
      border-bottom-color: transparent;
    }
    .makeup-spooky[data-makeup-utility-page="hitnrun"] .hnr_torrents[data-makeup-hnr-container]:has(> [data-makeup-hnr-columns="entry"])::after {
      content: '';
      position: absolute;
      inset: auto 6px -1px 0;
      border-bottom: 1px solid #1f0d03;
      pointer-events: none;
    }
    .makeup-spooky[data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] {
      margin-inline: 0;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns] {
      display: flex;
      align-items: center;
      box-sizing: border-box;
      width: 100% !important;
      height: auto;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] > * {
      box-sizing: border-box;
      height: auto;
      margin-inline: 0;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns] > * {
      box-sizing: border-box;
      min-width: 0;
      flex: 0 0 var(--makeup-hnr-column);
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns] > :first-child {
      flex: 1 1 0;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] > :last-child {
      flex-basis: calc(var(--makeup-hnr-column) + var(--makeup-hnr-row-inset));
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] .alcim {
      width: 100%;
      table-layout: fixed;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] .alcim td:has(.alcim_bal, .alcim_jobb) {
      width: 8px;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] .alcim td:nth-child(2) > div {
      width: auto;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="entry"] .hnr_tname :is(a, nobr) {
      white-space: normal;
      overflow-wrap: anywhere;
    }
    .makeup-default.makeup-profile {
      --makeup-hnr-columns: minmax(0, 1fr) repeat(7, minmax(0, 9.2%));
    }
    .makeup-default.makeup-profile
        :is(.hnr_torrents, table:has(> tbody > tr > .hnr_name)) {
      box-sizing: border-box;
      width: 100% !important;
    }
    .makeup-default.makeup-profile
        :is(.box_alcimek_all, .box_alcimek_all_mini):has(.hnr_tname) {
      display: grid;
      grid-template-columns: var(--makeup-hnr-columns);
      width: 100%;
    }
    .makeup-default.makeup-profile
        :is(.box_alcimek_all, .box_alcimek_all_mini):has(.hnr_tname) :is(.alcim, [class^="hnr_t"]) {
      width: 100%;
      box-sizing: border-box;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .makeup-default.makeup-profile :is(.hnr_all, .hnr_all2, .hnr_hl),
    .makeup-default.makeup-profile div:has(> .hnr_tname + .hnr_tstart) {
      box-sizing: border-box;
      width: 100% !important;
    }
    .makeup-default.makeup-profile :is(.hnr_all, .hnr_all2, .hnr_hl):has(> .hnr_name),
    .makeup-default.makeup-profile div:has(> .hnr_tname + .hnr_tstart) {
      display: grid;
      grid-template-columns: var(--makeup-hnr-columns);
      align-items: center;
    }
    .makeup-default.makeup-profile :is(.hnr_all, .hnr_all2, .hnr_hl) > [class^="hnr_"],
    .makeup-default.makeup-profile div:has(> .hnr_tname + .hnr_tstart) > [class^="hnr_t"] {
      width: auto;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .makeup-upload #main_tartalom table:has(> tbody > tr > .feltoltes_doboz) {
      width: 100%;
    }
    .makeup-upload #main_tartalom :is(#torrent_nev, #hasonlo_torrentek) {
      box-sizing: border-box;
      width: min(100%, 508px) !important;
    }
    .makeup-upload #main_tartalom #hasonlo_torrentek > * {
      box-sizing: border-box;
      max-width: 100%;
    }
    .makeup-upload #main_tartalom .feltoltes_lapoz {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 5px;
      width: auto;
      height: auto;
      min-height: 33px;
      margin: 30px auto 0;
    }
    .makeup-upload #main_tartalom .feltoltes_lapoz > :is(.upload_back, .upload_backin, .upload_next, .upload_nextin) {
      margin-inline: 0;
    }
    .makeup-list, .makeup-details {
      --makeup-cover: clamp(72px, 10vw, 128px);
      --makeup-type: 58px;
      --makeup-columns: minmax(0, 1fr) clamp(65px, 8vw, 100px)
                        clamp(55px, 7vw, 88px) repeat(3, clamp(22px, 4vw, 42px));
    }
    .makeup-wide {
      --makeup-site-width: 1160px;
      --makeup-site-gutter: 16px;
    }
    .makeup-wide :is(#container, #container_in) {
      width: 100%;
      table-layout: fixed;
      background-position: center top;
    }
    .makeup-wide #fej_fejlec {
      max-width: 100%;
    }
    .makeup-wide #main {
      background-position: center top;
    }
    .makeup-wide :is(#main_all, #menu_all, #infosav, #footer) {
      box-sizing: border-box;
      width: calc(100% - 2 * var(--makeup-site-gutter));
      max-width: var(--makeup-site-width);
      margin-inline: auto;
    }
    .makeup-default {
      /* The default frame has two 32 px edges in a 982 px texture. */
      --makeup-site-gutter: min(3.259vw, 40.44px);
    }
    .makeup-default:is(.makeup-list, .makeup-details) {
      --makeup-type: 54px;
    }
    .makeup-default.makeup-list .makeup-has-covers .makeup-group {
      padding-top: 3px;
    }
    .makeup-default.makeup-list .makeup-cover {
      min-width: 0;
      padding: 0 2px 3px;
    }
    .makeup-default.makeup-list .makeup-cover img:not([hidden]) {
      box-sizing: border-box;
      margin-bottom: 0;
      border: 1px solid #828282;
    }
    .makeup-default #container {
      max-width: calc(var(--makeup-site-width) + 2 * var(--makeup-site-gutter));
      background-size: 100% auto;
    }
    .makeup-xmas {
      --makeup-site-gutter: min(2.4vw, 23px);
      --makeup-request-border: #3b593b;
      --makeup-request-icon: #224622;
      --makeup-request-icon-alt: #244c24;
      /* The original red surround extends 1397 px from each edge of the green frame. */
      --makeup-xmas-surround-offset: calc(var(--makeup-site-width) / 2 + var(--makeup-site-gutter) + 698.5px);
      background:
        url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/theme/default/images/xmas-surround-left.png")
          calc(50% - var(--makeup-xmas-surround-offset)) top repeat-y,
        url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/theme/default/images/xmas-surround-right.png")
          calc(50% + var(--makeup-xmas-surround-offset)) top repeat-y,
        url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/theme/default/images/xmas-page-tile.png")
          center top repeat;
    }
    .makeup-xmas #container {
      background:
        url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/theme/default/images/xmas-frame-left.png")
          left top / var(--makeup-site-gutter) 54px repeat-y,
        url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/theme/default/images/xmas-frame-right.png")
          right top / var(--makeup-site-gutter) 54px repeat-y,
        #173f17;
    }
    .makeup-default #main {
      background-size: 100% auto;
    }
    .makeup-default :is(#fej_csik_felso, #fej_fejlec, #menu_bg) {
      width: calc(100% - 2 * var(--makeup-site-gutter));
      max-width: var(--makeup-site-width);
      background-size: 100% 100%;
    }
    .makeup-default #fej_fejlec {
      height: auto;
      aspect-ratio: 918 / 132;
      background-repeat: no-repeat;
    }
    .makeup-default #menu_bg #menu_all {
      width: 100%;
    }
    .makeup-xmas :is(#fej_csik_felso, #menu_bg, #footer) {
      position: relative;
      isolation: isolate;
      background-image: none;
    }
    .makeup-xmas #fej_csik_felso {
      --makeup-xmas-strip: url("https://static.ncore.pro/styles/xmas/fej_csik_felso.png");
      --makeup-xmas-strip-slice: 43;
      --makeup-xmas-strip-height: 9px;
    }
    .makeup-xmas #menu_bg {
      --makeup-xmas-strip: url("https://static.ncore.pro/styles/xmas/menu_bg.png");
      --makeup-xmas-strip-slice: 44;
      --makeup-xmas-strip-height: 29px;
    }
    .makeup-xmas #footer {
      --makeup-xmas-strip: url("https://static.ncore.pro/styles/xmas/footer_bg.png");
      --makeup-xmas-strip-slice: 43;
      --makeup-xmas-strip-height: 28px;
    }
    .makeup-xmas :is(#fej_csik_felso, #menu_bg, #footer)::before {
      content: '';
      position: absolute;
      inset-block-start: 0;
      --makeup-xmas-strip-tail: clamp(0px, (100vw - var(--makeup-site-width)) / 2 - var(--makeup-site-gutter) - 8px, calc((var(--makeup-xmas-strip-slice) - 23) * 1px));
      --makeup-xmas-strip-edge: calc(var(--makeup-site-gutter) + var(--makeup-xmas-strip-tail));
      inset-inline: calc(-1 * var(--makeup-xmas-strip-edge));
      height: var(--makeup-xmas-strip-height);
      z-index: -1;
      pointer-events: none;
      border-image: var(--makeup-xmas-strip) 0 var(--makeup-xmas-strip-slice) fill / 0 var(--makeup-xmas-strip-edge);
    }
    .makeup-default #infosav {
      background-size: 100% 100%;
    }
    .makeup-default #main_tartalom :is(.fobox_fej, .fobox_fej_alone, .lista_fej, .commentbox_fej, .box_forumtopic_all_fej) {
      background-repeat: no-repeat;
      background-size: 100% 100%;
    }
    .makeup-default #main_tartalom :is(.fobox_fej, .fobox_fej_alone, .lista_fej:not(.makeup-browser-header)) {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      height: auto;
      min-height: 23px;
      padding-block: 3px;
    }
    .makeup-default:not(.makeup-native-footer-height) :is(#container, #container_in, #div_body) {
      height: auto;
    }
    .makeup-request-details #main {
      min-height: 0;
    }
    .makeup-default #div_body {
      background-size: calc(100% - 2 * var(--makeup-site-gutter)) auto;
    }
    .makeup-default #div_body_space {
      height: 36px;
    }
    .makeup-default #footer {
      padding-left: 0;
      background-size: 100% 100%;
    }
    .makeup-wide :is(#menu_all, #footer) {
      display: flex;
    }
    .makeup-wide #menu_center {
      box-sizing: border-box;
      display: flex;
      flex: 1;
      flex-wrap: wrap;
      justify-content: space-between;
      width: auto;
      height: auto;
      min-width: 0;
    }
    .makeup-wide #menu_center .menu_text {
      flex-shrink: 0;
    }
    .makeup-wide #infosav {
      display: flex;
    }
    .makeup-wide .infosav_c {
      display: flex;
      flex: 1;
      justify-content: space-between;
      min-width: 0;
    }
    .makeup-wide #infosav_adatok {
      width: auto;
    }
    .makeup-wide #infosav_extra {
      flex-shrink: 0;
    }
    .makeup-wide #footer_center {
      flex: 1;
      min-width: 0;
    }
    .makeup-site-page #main_tartalom :is(.fobox_all, .fobox_all_alone, .lista_all, .box_forumtopic_all, .commentbox_all, #profile_top) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-site-page #main_tartalom :is(.fobox_all, .fobox_all_alone, .lista_all, .box_forumtopic_all, .commentbox_all)
        > :is(.fobox_fej, .fobox_fej_alone, .fobox_fej_t, .fobox_fej_b, .fobox_tartalom_t,
              .fobox_tartalom, .fobox_tartalom_alone, .fobox_lab, .fobox_lab_minimal,
              .lista_fej, .lista_fej_t, .lista_fej_b, .lista_lab, .box_forumtopic_all_fej,
              .forum_fobox_lab, .commentbox_fej, .commentbox_tartalom,
              .box_alcimek_all, .box_forum_all, .box_keresek_all, .box_toplista_all) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-helpdesk #main_tartalom :is(.fobox_fej, .fobox_fej_alone, .commentbox_fej, .userbox_fej, .lista_mini_fej) {
      background-repeat: no-repeat !important;
      background-size: 100% 100% !important;
    }
    .makeup-helpdesk #main_tartalom :is(.commentbox_fej, .commentbox_lab) {
      display: flex;
      align-items: center;
      height: auto;
      min-height: 34px;
      padding: 4px 15px;
    }
    .makeup-xmas.makeup-helpdesk form[name="helpdesk"] :is(select, .hsz_iconok, .hsz_textarea, .textarea_fancy) {
      box-sizing: border-box;
      max-width: 100%;
    }
    .makeup-xmas.makeup-helpdesk form[name="helpdesk"] .hsz_iconok {
      overflow-x: auto;
    }
    .makeup-xmas.makeup-helpdesk form[name="helpdesk"] .hsz_textarea {
      background-size: 100% 100%;
    }
    .makeup-xmas.makeup-request-details :is(.keres_hatter, .keres_nev) {
      max-width: 100%;
      overflow-wrap: anywhere;
    }
    .makeup-xmas.makeup-site-page .box_torrent_keresek:has(.box_nev_keres) > .box_alap_img {
      margin-block: 0;
      border-inline: 0;
    }
    .makeup-xmas.makeup-site-page #main_tartalom .feltoltes_doboz {
      width: clamp(110px, 20%, 180px);
    }
    .makeup-xmas.makeup-site-page #main_tartalom .feltoltes_box > input.beviteliMezo[type="text"] {
      box-sizing: border-box;
      width: min(100%, 508px);
    }
    .makeup-xmas.makeup-site-page #main_tartalom .feltoltes_box :is(textarea, select, iframe) {
      box-sizing: border-box;
      max-width: 100%;
    }
    .makeup-xmas.makeup-site-page #main_tartalom :is(.box_alcimek_all:has(.box_users_varos), .box_felhasznalok:has(.box_telepules)) {
      box-sizing: border-box;
      width: auto;
      height: auto;
      margin-inline: 5px;
    }
    .makeup-xmas.makeup-site-page :is(.box_alcimek_all:has(.box_users_varos),
        .box_felhasznalok :is(.box_nagy_users, .box_nagy2_users):has(.box_telepules)) {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      align-items: center;
    }
    .makeup-xmas.makeup-site-page .box_alcimek_all:has(.box_users_varos) > div {
      box-sizing: border-box;
      width: auto;
      height: auto;
      margin: 0;
    }
    .makeup-xmas.makeup-site-page .box_alcimek_all:has(.box_users_varos) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    .makeup-xmas.makeup-site-page .box_alcimek_all:has(.box_users_varos) .alcim :is(td:first-child, td:last-child) {
      display: none;
    }
    .makeup-xmas.makeup-site-page .box_alcimek_all:has(.box_users_varos) .alcim td:nth-child(2) > div {
      width: auto;
      overflow-wrap: anywhere;
    }
    .makeup-xmas.makeup-site-page .box_felhasznalok :is(.box_nagy_users, .box_nagy2_users):has(.box_telepules) {
      float: none;
      width: 100%;
      height: auto;
      min-height: 34px;
    }
    .makeup-xmas.makeup-site-page .box_felhasznalok :is(.box_nev_users, .box_rang, .box_regtime, .box_lastvisit, .box_telepules) {
      width: auto;
      min-width: 0;
      margin: 0;
      padding: 4px 6px;
      overflow-wrap: anywhere;
    }
    .makeup-xmas.makeup-site-page .box_felhasznalok:has(.box_telepules) .users_box_sepa {
      display: none;
    }
    .makeup-profile #profile_top {
      display: flex;
      box-sizing: border-box;
      width: 100%;
      height: auto;
      min-height: 32px;
    }
    .makeup-default.makeup-profile #profile_top {
      display: block;
      min-height: 24px;
      padding: 4px 8px;
      line-height: 14px;
      overflow-wrap: anywhere;
    }
    .makeup-profile #profile_top .profile_top_c {
      flex: 1;
      min-width: 0;
      height: auto;
      width: auto;
      padding-inline: 8px;
      overflow-wrap: anywhere;
    }
    .makeup-profile #profil_right {
      --makeup-profile-stats: minmax(0, 1fr) repeat(5, clamp(46px, 7vw, 75px));
      display: flow-root;
      float: none;
      width: auto;
    }
    .makeup-profile #profil_right :is(.lista_mini_all, .profile_torrent_lenyilo_middle) {
      box-sizing: border-box;
      width: 100% !important;
    }
    .makeup-profile #profil_right :is(.lista_mini_fej, .userbox_fej) {
      background-repeat: no-repeat !important;
      background-size: 100% 100% !important;
    }
    .makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l),
    .makeup-profile #profil_right :is(.box_torrent_mini, .box_torrent_mini2, .box_torrent):has(.box_profil_arany2, .box_profil_l2) {
      display: grid;
      grid-template-columns: 58px var(--makeup-profile-stats);
      align-items: center;
      box-sizing: border-box;
      width: 100%;
      height: auto;
    }
    .makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l) > div {
      box-sizing: border-box;
      min-width: 0;
      margin: 0;
    }
    .makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    .makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l) .alcim
        :is(td:first-child, td:last-child) {
      width: 8px;
    }
    .makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l) .alcim td:nth-child(2) > div {
      width: auto;
      overflow-wrap: anywhere;
    }
    .makeup-profile #profil_right :is(.box_torrent_mini, .box_torrent_mini2, .box_torrent):has(.box_profil_arany2, .box_profil_l2) > .box_alap_img {
      position: static;
      box-sizing: border-box;
      grid-column: 1;
      grid-row: 1;
      align-self: center;
      height: auto;
      margin: 0;
      padding: 2px;
      text-align: center;
    }
    .makeup-profile #profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) {
      display: grid;
      grid-column: 2 / -1;
      grid-row: 1;
      grid-template-columns: var(--makeup-profile-stats);
      align-items: center;
      box-sizing: border-box;
      width: auto;
      height: auto;
      min-height: 34px;
      margin: 0;
      padding: 0;
      border-inline-width: 0;
    }
    .makeup-profile #profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) > div:not(.users_box_sepa),
    .makeup-profile #profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) :is(.torrent_txt_mini, .torrent_txt_mini2, .box_nev_mini, .box_nev_mini2) {
      width: auto;
      min-width: 0;
      margin: 0;
      padding: 4px 5px;
      overflow-wrap: anywhere;
      white-space: normal;
      float: none;
    }
    .makeup-profile #profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) :is(.torrent_txt_mini, .torrent_txt_mini2, .box_nev_mini, .box_nev_mini2) :is(a, nobr) {
      overflow-wrap: anywhere;
      white-space: normal;
    }
    .makeup-profile #profil_right :is(
      .box_alcimek_all:has(.box_profil_l), .box_alcimek_all_mini:has(.box_profil_l),
      .box_torrent_mini:has(.box_profil_l2), .box_torrent_mini2:has(.box_profil_l2), .box_torrent:has(.box_profil_l2),
      .box_torrent_all_mini:has(> .box_nagy_mini > .box_profil_l2)
    ) {
      --makeup-profile-stats: minmax(0, 1fr) repeat(3, clamp(34px, 5vw, 52px));
    }
    .makeup-profile #profil_right .box_torrent_all_mini:has(> .box_alap_img + .box_nagy_mini > .box_profil_l2) {
      display: grid;
      grid-template-columns: 58px var(--makeup-profile-stats);
      align-items: center;
      width: 100%;
    }
    .makeup-profile #profil_right .box_torrent_all_mini:has(> .box_alap_img + .box_nagy_mini > .box_profil_l2) > .box_alap_img {
      position: static;
      height: auto;
      grid-column: 1;
      margin: 0;
      text-align: center;
    }
    .makeup-profile #profil_right .box_torrent_all_mini > .box_nagy_mini:has(> .box_profil_l2) {
      grid-row: auto;
    }
    @media (max-width: 700px) {
      .makeup-profile #profil_left {
        float: none;
        max-width: 100%;
        margin: 0 auto 12px;
      }
    }
    .makeup-site-page {
      --makeup-request-columns: minmax(0, 1fr) 64px 60px 82px 90px 100px 100px;
      --makeup-forum-columns: minmax(0, 1fr) 80px 80px clamp(180px, 23vw, 290px);
    }
    .makeup-site-page .box_alcimek_all:has(.box_keres_nev),
    .makeup-site-page .box_torrent_keresek:has(.box_nev_keres) {
      display: grid;
      grid-template-columns: 58px var(--makeup-request-columns);
    }
    .makeup-default.makeup-site-page .box_alcimek_all:has(.box_keres_nev),
    .makeup-default.makeup-site-page .box_torrent_keresek:has(.box_nev_keres) {
      grid-template-columns: 54px var(--makeup-request-columns);
    }
    .makeup-default.makeup-site-page .box_alcimek_all:has(.box_keres_nev) + .box_keresek_all {
      margin-top: 2px;
    }
    .makeup-default.makeup-site-page .box_alcimek_all:has(.box_keres_nev) .alcim td:nth-child(2) > div {
      box-sizing: border-box;
      width: auto;
      height: auto;
      min-height: 20px;
      padding-block: 3px;
      line-height: 14px;
      overflow-wrap: anywhere;
    }
    .makeup-default.makeup-site-page .box_torrent_keresek:has(.box_nev_keres) {
      border-block: 1px solid var(--makeup-request-border, #828282);
    }
    .makeup-default.makeup-site-page .box_torrent_keresek > :is(.box_nagy, .box_nagy2):has(.box_nev_keres) {
      border: 0;
      box-shadow: inset -1px 0 var(--makeup-request-border, #828282);
    }
    .makeup-default.makeup-site-page .box_torrent_keresek > :is(.box_nagy, .box_nagy2):has(.box_nev_keres) > .users_box_sepa {
      display: none;
    }
    .makeup-default.makeup-site-page .box_torrent_keresek:has(.box_nev_keres) > .box_alap_img {
      display: grid;
      place-items: center;
      align-self: stretch;
      border-block: 0;
      background-color: var(--makeup-request-icon, #616161);
    }
    .makeup-default.makeup-site-page .box_torrent_keresek:has(> .box_nagy2 > .box_nev_keres) > .box_alap_img {
      background-color: var(--makeup-request-icon-alt, #545454);
    }
    .makeup-default.makeup-site-page .box_torrent_keresek > .box_alap_img img {
      display: block;
      max-width: 100%;
    }
    .makeup-site-page .box_alcimek_all:has(.box_forum_tema):not(:has(.box_forum_indito)),
    .makeup-site-page .box_forum:has(.box_forum_tema_txt) {
      display: grid;
      grid-template-columns: 50px var(--makeup-forum-columns);
    }
    .makeup-site-page :is(.box_torrent_keresek:has(.box_nev_keres), .box_forum:has(.box_forum_tema_txt)) {
      box-sizing: border-box;
      width: 100%;
      height: auto;
      min-height: 41px;
    }
    .makeup-site-page .box_torrent_keresek > :is(.box_nagy, .box_nagy2):has(.box_nev_keres),
    .makeup-site-page .box_forum > :is(.box_nagy_forum_right, .box_nagy2_forum_right) {
      display: grid;
      grid-column: 2 / -1;
      grid-row: 1;
      align-items: center;
      box-sizing: border-box;
      min-width: 0;
      width: auto;
      height: auto;
      margin: 0;
      padding: 0;
      border-inline-width: 0;
      transition-property: background-color, border-color;
    }
    .makeup-site-page .box_torrent_keresek > :is(.box_nagy, .box_nagy2):has(.box_nev_keres) {
      grid-template-columns: var(--makeup-request-columns);
    }
    .makeup-site-page .box_forum > :is(.box_nagy_forum_right, .box_nagy2_forum_right) {
      grid-template-columns: var(--makeup-forum-columns);
    }
    .makeup-site-page .box_torrent_keresek:has(.box_nev_keres) > .box_alap_img,
    .makeup-site-page .box_forum:has(.box_forum_tema_txt) > :is(.box_nagy_forum_left, .box_nagy2_forum_left) {
      position: static;
      grid-column: 1;
      grid-row: 1;
      box-sizing: border-box;
      width: auto;
      margin: 0;
    }
    .makeup-site-page .box_torrent_keresek:has(.box_nev_keres) > .box_alap_img {
      align-self: center;
      height: auto;
      text-align: center;
    }
    .makeup-site-page :is(.box_nev_keres, .box_kerve_keres, .box_pont_keres, .box_teljesitve_keres,
        .box_feltolto_keres, .box_ideje_keres, .box_kerte_keres, .box_forum_tema_txt,
        .box_forum_temak_txt, .box_forum_szoltak_txt, .box_forum_utolso_txt) {
      box-sizing: border-box;
      min-width: 0;
      width: auto;
      height: auto;
      margin: 0;
      padding: 4px 6px;
      overflow-wrap: anywhere;
    }
    .makeup-site-page .box_alcimek_all:is(:has(.box_keres_nev), :has(.box_forum_tema):not(:has(.box_forum_indito))) {
      width: 100%;
      height: auto;
    }
    .makeup-site-page .box_alcimek_all:is(:has(.box_keres_nev), :has(.box_forum_tema):not(:has(.box_forum_indito))) > div {
      box-sizing: border-box;
      min-width: 0;
      margin: 0;
    }
    .makeup-site-page .box_alcimek_all:is(:has(.box_keres_nev), :has(.box_forum_tema):not(:has(.box_forum_indito))) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    .makeup-site-page .box_alcimek_all:is(:has(.box_keres_nev), :has(.box_forum_tema):not(:has(.box_forum_indito))) .alcim :is(td:first-child, td:last-child) {
      width: 8px;
    }
    .makeup-site-page .box_alcimek_all:is(:has(.box_keres_nev), :has(.box_forum_tema):not(:has(.box_forum_indito))) .alcim td:nth-child(2) > div {
      width: auto;
    }
    .makeup-site-page .forum_oldalnev {
      width: auto;
      max-width: 65%;
    }
    .makeup-site-page .forum_kedvencek {
      float: right;
      width: auto;
    }
    .makeup-forum #main_tartalom :is(.fobox_fej, .lista_fej, .commentbox_fej, .box_forumtopic_all_fej) {
      display: flex;
      align-items: center;
      box-sizing: border-box;
      width: 100%;
      height: auto;
      min-height: 23px;
      padding-block: 3px;
      margin-inline: 0;
      background-size: 100% 100%;
    }
    .makeup-forum :is(.fobox_tartalom, .forum_fobox_lab, .hsz_block) {
      display: flow-root;
      overflow-wrap: anywhere;
    }
    .makeup-forum :is(.forum_pager, .forum_newtopic),
    .makeup-forum :is(.forum_oldalnev, .forum_kedvencek) {
      max-width: 100%;
      width: auto;
    }
    .makeup-forum .forum_newtopic {
      float: right;
    }
    .makeup-forum .forum_stuff {
      height: auto;
      min-height: 12px;
    }
    .makeup-forum .box_forum_all {
      width: 100%;
      margin-inline: 0;
    }
    .makeup-forum .box_alcimek_all:has(.box_forum_tema) {
      display: grid;
      grid-template-columns: 50px var(--makeup-forum-columns);
      height: auto;
    }
    .makeup-forum .box_alcimek_all:has(.box_forum_tema) > div {
      min-width: 0;
      margin: 0;
    }
    .makeup-forum .box_alcimek_all:has(.box_forum_tema) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    .makeup-forum .box_alcimek_all:has(.box_forum_tema) .alcim :is(td:first-child, td:last-child) {
      width: 8px;
    }
    .makeup-forum .box_alcimek_all:has(.box_forum_tema) .alcim td:nth-child(2) > div {
      box-sizing: border-box;
      width: auto;
      height: auto;
      min-height: 20px;
      padding-block: 3px;
      line-height: 14px;
      overflow-wrap: anywhere;
    }
    .makeup-forum .box_forum:has(.box_forum_tema_txt) {
      border-block: 1px solid #828282;
    }
    .makeup-forum .box_forum > :is(.box_nagy_forum_left, .box_nagy2_forum_left) {
      display: grid;
      place-items: center;
      height: auto;
      border-block: 0;
    }
    .makeup-forum .box_forum > :is(.box_nagy_forum_left, .box_nagy2_forum_left) > div {
      float: none;
      margin: 0;
    }
    .makeup-forum .box_forum > :is(.box_nagy_forum_right, .box_nagy2_forum_right) {
      border: 0;
      box-shadow: inset -1px 0 #828282;
    }
    .makeup-forum .box_forum_indito_txt {
      box-sizing: border-box;
      width: auto;
      min-width: 0;
      margin: 0;
      padding: 4px 6px;
      overflow-wrap: anywhere;
    }
    .makeup-forum .box_forum_tema_txt2 {
      margin-top: 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_bal {
      width: min(168px, 24%);
      margin: 0 10px 0 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_all,
    .makeup-spooky.makeup-details .hsz_jobb_all {
      display: flow-root;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb {
      float: none;
      width: auto;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_felso_ico {
      margin: 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_felso {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 3px 8px;
      min-height: 31px;
      height: auto;
      box-sizing: border-box;
      padding: 4px 8px;
      margin: 0;
      background-size: 100% 100%;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_felso_txt {
      flex: 1 1 140px;
      min-width: 0;
      width: auto;
      margin: 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_felso_date {
      margin: 0 0 0 auto;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_felso_thumbs {
      order: 1;
      margin: 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_comment {
      margin-inline: 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) :is(.hsz_avatar_also, .hr_stuff, .hsz_iconok, .hsz_textarea, .textarea_fancy),
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) :is(.hsz_avatar, .hsz_jobb_comment) :is(img, iframe, video) {
      box-sizing: border-box;
      max-width: 100%;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) :is(.hsz_avatar, .hsz_jobb_comment) img {
      height: auto;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hr_stuff {
      width: 100%;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) :is(.hr_stuff, .hsz_avatar_also) {
      background-size: 100% 100%;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_iconok {
      overflow-x: auto;
    }
    .makeup-site-page .news_block_left {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-site-page .news_block_left:has(~ .news_block_right) {
      width: calc(100% - 252px);
    }
    .makeup-site-page .news_block_right {
      box-sizing: border-box;
      float: right;
      width: 218px;
      margin-left: 0;
    }
    .makeup-site-page .news_block_left .news_right2 {
      width: 100%;
    }
    .makeup-site-page .news_block_left .news_right {
      width: calc(100% - 85px);
    }
    .makeup-site-page #wiki_left:has(~ #wiki_right) {
      box-sizing: border-box;
      width: calc(100% - 244px);
      margin-right: 0;
    }
    .makeup-site-page #wiki_right {
      box-sizing: border-box;
      float: right;
      width: 220px;
      margin-left: 0;
    }
    @media (max-width: 1000px) {
      .makeup-wide #menu_all {
        height: auto;
      }
    }
    @media (max-width: 850px) {
      .makeup-site-page {
        --makeup-request-columns: minmax(0, 1fr) 46px 42px 65px 70px 82px 72px;
        --makeup-forum-columns: minmax(0, 1fr) 58px 60px clamp(125px, 25vw, 220px);
      }
    }
    @media (max-width: 720px) {
      .makeup-site-page .news_block_left:has(~ .news_block_right),
      .makeup-site-page :is(.news_block_right, #wiki_left:has(~ #wiki_right), #wiki_right) {
        float: none;
        width: 100%;
      }
    }
    .makeup-list :is(#torrents1, #torrents2), .makeup-list .makeup-browser,
    .makeup-details #main_tartalom > :is(.fobox_all, .fobox_all_alone) {
      width: 100%;
    }
    .makeup-list :is(#torrents1, #torrents2) > :is(.fobox_tartalom, .fobox_fej, .fobox_fej_t, .fobox_fej_b, .fobox_tartalom_t, .fobox_lab),
    .makeup-list .makeup-browser > :is(.lista_fej, .lista_fej_t, .lista_fej_b, .box_alcimek_all, .box_torrent_all, .lista_lab),
    .makeup-details #main_tartalom :is(.fobox_fej, .fobox_fej_t, .fobox_fej_b, .fobox_tartalom_t, .fobox_tartalom, .fobox_tartalom_alone, .fobox_lab) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-list #torrents1 #kategoriak div[id$="_resz"]:has(> table),
    .makeup-list #torrents1 #kategoriak div[id$="_resz"] > table {
      margin-inline: auto;
    }
    .makeup-list #torrents1 table, .makeup-details #main_tartalom img {
      max-width: 100%;
    }
    .makeup-details #main_tartalom :is(.fobox_tartalom, .torrent_leiras) {
      overflow-wrap: anywhere;
    }
    .makeup-details #main_tartalom .torrent_leiras {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-details :is(.commentbox_all, .commentbox_fej, .commentbox_tartalom) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-wide.makeup-details:not(.makeup-default) .commentbox_fej {
      display: flex;
      align-items: center;
      min-height: 22px;
      height: auto;
      padding: 3px 12px;
      background: #303134;
      border-inline-start: 4px solid #84bd00;
    }
    .makeup-xmas #main_tartalom .commentbox_fej {
      display: flex;
      align-items: center;
      min-height: 23px;
      height: auto;
      padding-block: 3px;
    }
    .makeup-default.makeup-details #main_tartalom :is(.hsz_block, .hsz_jobb_all) {
      display: flow-root;
    }
    .makeup-default.makeup-details #main_tartalom :is(.hsz_jobb_all, .hsz_jobb) {
      float: none;
      width: auto;
    }
    .makeup-default.makeup-details #main_tartalom .hsz_jobb_comment {
      overflow-wrap: anywhere;
    }
    .makeup-default.makeup-details #main_tartalom .hsz_block + .hr_stuff {
      width: 100%;
      background-size: 100% 100%;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb_felso {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 2px 12px;
      position: relative;
      box-sizing: border-box;
      width: 100%;
      height: auto;
      min-height: 23px;
      margin: 0 0 10px;
      padding: 3px 6px;
      text-align: left;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb_felso .hsz_jobb_felso_txt {
      width: auto;
      min-width: 0;
      margin: 0;
      overflow-wrap: anywhere;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb_felso .hsz_jobb_felso_date {
      margin: 0 0 0 auto;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb_felso .hsz_jobb_felso_thumbs {
      order: 1;
      margin: 0;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb .hsz_jobb_comment {
      margin-top: 0;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb {
      display: flow-root;
      float: none;
      width: auto;
    }
    .makeup-list .makeup-browser:not(.makeup-has-covers) {
      --makeup-cover: 0px;
      --makeup-uploader: 100px;
    }
    .makeup-list .makeup-browser .box_alcimek_all,
    .makeup-details #otherlist .box_alcimek_all_mini {
      display: grid;
      grid-template-columns: var(--makeup-type) var(--makeup-columns);
      height: auto;
    }
    .makeup-list .makeup-browser .box_alcimek_all {
      grid-template-columns: var(--makeup-type) var(--makeup-columns) var(--makeup-uploader, 0px);
    }
    .makeup-list .makeup-has-covers .box_alcimek_all {
      grid-template-columns: var(--makeup-cover) var(--makeup-type) var(--makeup-columns);
    }
    .makeup-list .makeup-browser .box_alcimek_all > div,
    .makeup-details #otherlist .box_alcimek_all_mini > div {
      box-sizing: border-box;
      min-width: 0;
      margin: 0;
    }
    :is(.makeup-list .makeup-browser .box_alcimek_all, .makeup-details #otherlist) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    :is(.makeup-list .makeup-browser .box_alcimek_all, .makeup-details #otherlist) .alcim :is(td:first-child, td:last-child) {
      width: 8px;
    }
    :is(.makeup-list .makeup-browser .box_alcimek_all, .makeup-details #otherlist .box_alcimek_all_mini) .alcim td:nth-child(2) > div {
      width: auto;
    }
    .makeup-wide-list .makeup-group {
      grid-template-columns: minmax(0, 1fr);
    }
    .makeup-wide-list .makeup-cover {
      display: none;
    }
    .makeup-group {
      display: grid;
      grid-template-columns: var(--makeup-cover) minmax(0, 1fr);
    }
    .makeup-list:not(.makeup-default) .makeup-has-covers .makeup-cover {
      padding-top: 3px;
    }
    .makeup-list:not(.makeup-default, .makeup-spooky) .makeup-has-covers .makeup-entry .box_alap_img {
      align-self: start;
    }
    .makeup-list:not(.makeup-default) .makeup-has-covers .makeup-entry .box_alap_img :is(a, img) {
      display: block;
    }
    .makeup-list:not(.makeup-default) .makeup-has-covers .makeup-entry .box_alap_img > :is(a, img) {
      margin-inline-start: 2px;
    }
    .makeup-cover img:not([hidden]) {
      display: block;
      width: 100%;
      height: auto;
      margin-bottom: 6px;
    }
    .makeup-group[hidden], .makeup-entry[hidden], .makeup-empty[hidden] {
      display: none;
    }
    .makeup-list .makeup-entry > .box_torrent,
    .makeup-details #otherlist :is(.box_torrent_mini, .box_torrent_mini2) {
      display: grid;
      grid-template-columns: var(--makeup-type) minmax(0, 1fr);
      width: 100%;
      height: auto;
      min-height: 34px;
    }
    .makeup-list .makeup-entry :is(.box_nagy, .box_nagy2),
    .makeup-details #otherlist .box_nagy_mini {
      display: grid;
      align-items: center;
      grid-template-columns: var(--makeup-columns);
      box-sizing: border-box;
      padding: 0;
      margin: 0;
      width: auto;
      height: auto;
      min-width: 0;
    }
    .makeup-list .makeup-browser:not(.makeup-has-covers) .makeup-entry :is(.box_nagy, .box_nagy2) {
      grid-template-columns: var(--makeup-columns) var(--makeup-uploader);
    }
    :is(.makeup-list .makeup-entry :is(.box_nagy, .box_nagy2), .makeup-details #otherlist .box_nagy_mini) > div {
      width: auto;
      min-width: 0;
      margin: 0;
      overflow-wrap: anywhere;
    }
    :is(.makeup-list .makeup-entry, .makeup-details #otherlist) .users_box_sepa {
      display: none;
    }
    :is(.makeup-list .makeup-entry, .makeup-details #otherlist) .box_alap_img {
      position: static;
      box-sizing: border-box;
      grid-column: 1;
      grid-row: 1;
      align-self: center;
      height: auto;
      padding: 2px;
      margin: 0;
      text-align: center;
    }
    .makeup-default.makeup-list .makeup-entry > .box_torrent,
    .makeup-default.makeup-details #otherlist :is(.box_torrent_mini, .box_torrent_mini2) {
      box-sizing: border-box;
      border: 1px solid #828282;
    }
    .makeup-default.makeup-list .makeup-entry > .box_torrent > :is(.box_nagy, .box_nagy2),
    .makeup-default.makeup-details #otherlist .box_nagy_mini {
      border: 0;
    }
    .makeup-default :is(.makeup-entry, #otherlist) .box_alap_img {
      display: grid;
      place-items: center;
      align-self: stretch;
      min-width: 0;
      padding-inline: 1px;
      border-width: 0 1px 0 0;
    }
    .makeup-default .makeup-entry .box_alap_img {
      align-items: start;
      background-color: #616161;
    }
    .makeup-default .makeup-entry .box_torrent:has(> .box_nagy2) > .box_alap_img {
      background-color: #545454;
    }
    :is(.makeup-list .makeup-entry, .makeup-details #otherlist) .box_alap_img img {
      max-width: 100%;
      vertical-align: middle;
    }
    .makeup-brutecore.makeup-list .makeup-entry :is(.box_nagy, .box_nagy2) {
      border-right: 2px solid transparent;
    }
    .makeup-brutecore.makeup-list .makeup-entry :is(.box_nagy, .box_nagy2):hover {
      border-right-color: #84bd00;
    }
    .makeup-list .makeup-entry .tabla_szoveg {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 4px 5px;
    }
    .makeup-list .makeup-entry .makeup-status-icons {
      display: flex;
      flex: none;
      align-items: center;
      gap: 4px;
      margin-inline-start: auto;
    }
    .makeup-spooky.makeup-list .makeup-entry :has(> .tabla_szoveg + .makeup-status-icons) {
      display: grid;
      grid-template-columns: minmax(0, 1fr) max-content;
    }
    .makeup-spooky.makeup-list .makeup-entry .tabla_szoveg {
      grid-column: 1;
    }
    .makeup-spooky.makeup-list .makeup-entry .makeup-status-icons {
      grid-column: 2;
      grid-row: 1;
      align-self: center;
      flex-direction: row-reverse;
      min-inline-size: 48px;
      padding-inline-end: 5px;
      margin-inline-start: 0;
    }
    .makeup-spooky.makeup-list .makeup-entry .makeup-status-icons > :not(.torrent_hidden) {
      scale: 0.9;
    }
    .makeup-list .makeup-entry .makeup-status-icons > .torrent_new {
      order: -1;
    }
    .makeup-spooky.makeup-list .makeup-entry .makeup-status-icons > .torrent_new {
      order: 1;
    }
    .makeup-list .makeup-entry .makeup-status-icons > * {
      flex: none;
      margin: 0;
    }
    .makeup-list .makeup-entry :is(.torrent_konyvjelzo, .torrent_konyvjelzo2) {
      flex: none;
      margin: 0;
    }
    .makeup-list .makeup-entry :is(.torrent_txt, .torrent_txt2),
    .makeup-details #otherlist .box_txt_ownfree {
      width: auto;
      min-width: 0;
      margin: 0;
      padding: 4px 5px;
      overflow: visible;
    }
    .makeup-list .makeup-entry :is(.torrent_txt, .torrent_txt2) {
      flex: 1;
      padding: 0;
    }
    :is(.makeup-list .makeup-entry :is(.torrent_txt, .torrent_txt2), .makeup-details #otherlist .box_txt_ownfree) :is(a, nobr) {
      white-space: normal;
      overflow-wrap: anywhere;
      max-width: 100%;
    }
    :is(.makeup-list .makeup-entry :is(.torrent_txt, .torrent_txt2), .makeup-details #otherlist .box_txt_ownfree) a[href*="action=details"] {
      font-size: 13px;
      line-height: 1.35;
    }
    .makeup-details #otherlist {
      box-sizing: border-box;
    }
    .makeup-details #otherlist :is(.lista_mini_all, .box_torrent_all, .box_alcimek_all_mini, .box_torrent_mini, .box_torrent_mini2),
    .makeup-details #otherlist :has(.lista_mini_all, .box_alcimek_all_mini, .box_torrent_mini, .box_torrent_mini2) {
      box-sizing: border-box;
      width: 100% !important;
      max-width: 100% !important;
      margin-inline: 0 !important;
      padding-inline: 0 !important;
    }
    .makeup-details #otherlist table:not(.alcim) {
      border-spacing: 0 !important;
    }
    .makeup-details #otherlist .lista_mini_fej {
      background-repeat: no-repeat !important;
      background-size: 100% 100% !important;
    }
    .makeup-details #otherlist,
    .makeup-details:not(.makeup-default) .hsz_jobb_felso {
      position: relative;
      left: var(--makeup-panel-offset, 0px);
      right: auto;
      width: var(--makeup-panel-width, 100%) !important;
      max-width: none;
      margin-inline: 0 !important;
    }
    .makeup-details #otherlist :is(.box_nagy_mini, .box_nev_mini_ownfree, .box_txt_ownfree, .box_nev_ownfree) {
      width: auto !important;
    }
    .makeup-details #otherlist .box_nev_ownfree {
      text-align: left;
    }
    .makeup-list .makeup-entry :is(.torrent_lenyilo, .torrent_lenyilo2) {
      margin: 0;
    }
    .makeup-list .makeup-entry :is(.torrent_lenyilo_lehetoseg, .torrent_lenyilo_tartalom, .torrent_leiras, .hr_stuff) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-list .makeup-entry .torrent_lenyilo_tartalom {
      overflow-x: auto;
    }
    .makeup-list .makeup-entry .torrent_lenyilo_tartalom .banner {
      zoom: 50%;
    }
    .makeup-spooky {
      --makeup-spooky-extra: clamp(0px, calc(100vw - 1007px), 253px);
      --makeup-spooky-panel-width: calc(907px + var(--makeup-spooky-extra));
      /* Match the width of the painted frame to the panels while keeping the artwork's height. */
      background-size: calc(1700px + var(--makeup-spooky-extra) * 1.8743) 1076px;
    }
    .makeup-spooky #main_all {
      width: calc(975px + var(--makeup-spooky-extra));
    }
    .makeup-spooky #main {
      width: calc(973px + var(--makeup-spooky-extra));
    }
    .makeup-spooky #menu_bg {
      width: calc(768px + var(--makeup-spooky-extra) * .847);
      padding-left: calc(135px + var(--makeup-spooky-extra) * .149);
    }
    .makeup-spooky #infosav {
      width: calc(740px + var(--makeup-spooky-extra) * .816);
      padding-left: calc(140px + var(--makeup-spooky-extra) * .154);
    }
    .makeup-spooky #infosav_adatok {
      width: calc(580px + var(--makeup-spooky-extra) * .816);
    }
    .makeup-spooky #footer_bg {
      width: calc(947px + var(--makeup-spooky-extra));
      background-size: 100% 100%;
    }
    .makeup-spooky #footer_center {
      width: calc(747px + var(--makeup-spooky-extra));
    }
    .makeup-spooky #main_tartalom :is(.fobox_fej, .fobox_fej_alone, .fobox_lab, .fobox_lab_alone, .commentbox_fej, .commentbox_lab, .lista_fej) {
      background-size: 100% auto;
    }
    .makeup-spooky #main_tartalom :is(.fobox_tartalom, .fobox_tartalom_alone, .commentbox_tartalom) {
      background-size: 100% auto;
    }
    .makeup-spooky-site #main_tartalom {
      width: var(--makeup-spooky-panel-width);
      margin-inline: auto;
    }
    .makeup-spooky-site #main_tartalom > :is(.userbox_all, .lista_mini_all) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-spooky-site #main_tartalom .feltoltes_doboz {
      width: 180px;
    }
    .makeup-spooky-site #main_tartalom .feltoltes_box > input.beviteliMezo[type="text"] {
      box-sizing: border-box;
      width: min(100%, 508px);
    }
    .makeup-spooky-site #main_tartalom .feltoltes_box :is(textarea, select, iframe) {
      box-sizing: border-box;
      max-width: 100%;
    }
    .makeup-spooky-site #main_tartalom :is(.box_alcimek_all:has(.box_users_varos), .box_felhasznalok:has(.box_telepules)) {
      box-sizing: border-box;
      width: auto;
      height: auto;
      margin-inline: 5px;
    }
    .makeup-spooky-site :is(.box_alcimek_all:has(.box_users_varos),
        .box_felhasznalok :is(.box_nagy_users, .box_nagy2_users):has(.box_telepules)) {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      align-items: center;
    }
    .makeup-spooky-site .box_alcimek_all:has(.box_users_varos) > div {
      box-sizing: border-box;
      width: auto;
      height: auto;
      margin: 0;
    }
    .makeup-spooky-site .box_alcimek_all:has(.box_users_varos) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    .makeup-spooky-site .box_alcimek_all:has(.box_users_varos) .alcim :is(td:first-child, td:last-child) {
      display: none;
    }
    .makeup-spooky-site .box_alcimek_all:has(.box_users_varos) .alcim td:nth-child(2) > div {
      width: auto;
      overflow-wrap: anywhere;
    }
    .makeup-spooky-site .box_felhasznalok :is(.box_nagy_users, .box_nagy2_users):has(.box_telepules) {
      float: none;
      width: 100%;
      height: auto;
      min-height: 34px;
    }
    .makeup-spooky-site .box_felhasznalok :is(.box_nev_users, .box_rang, .box_regtime, .box_lastvisit, .box_telepules) {
      width: auto;
      min-width: 0;
      margin: 0;
      padding: 4px 6px;
      overflow-wrap: anywhere;
    }
    .makeup-spooky-site .box_felhasznalok:has(.box_telepules) .users_box_sepa {
      display: none;
    }
    .makeup-spooky.makeup-profile #profile_top {
      min-height: 0;
      padding: 5px 10px;
      line-height: 1.4;
    }
    .makeup-spooky.makeup-profile #profile_top .profile_top_c {
      padding-inline: 0;
    }
    .makeup-spooky.makeup-profile #profil1 > .fobox_tartalom:has(> #profil_left + #profil_right) {
      display: grid;
      grid-template-columns: 274px minmax(0, 1fr);
      gap: 20px;
      align-items: start;
      padding: 6px 14px 14px;
    }
    .makeup-spooky.makeup-profile #profil1 :is(#profil_left, #profil_right) {
      float: none;
      width: auto;
      min-width: 0;
      margin: 0;
    }
    .makeup-spooky.makeup-profile #profil_avatar img {
      max-width: 100%;
      height: auto;
    }
    .makeup-spooky.makeup-profile #profil_left .userbox_tartalom_mini:has(> :is(.profil_jobb_elso, .profil_jobb_elso2)) {
      display: grid;
      grid-template-columns: 60px minmax(0, 1fr);
      column-gap: 8px;
      align-items: baseline;
      overflow-wrap: anywhere;
    }
    .makeup-spooky.makeup-profile #profil_left .userbox_tartalom_mini:has(> .profil_jobb_elso2) {
      grid-template-columns: 140px minmax(0, 1fr);
    }
    .makeup-spooky.makeup-profile #profil_left :is(.profil_jobb_elso, .profil_jobb_elso2) {
      float: none;
      width: auto;
    }
    .makeup-spooky.makeup-profile #profil_left .profil_jobb_valaszto {
      grid-column: 1 / -1;
      margin: 3px 0;
    }
    .makeup-spooky.makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l),
    .makeup-spooky.makeup-profile #profil_right :is(.box_torrent_mini, .box_torrent_mini2):has(.box_profil_arany2, .box_profil_l2) {
      margin-inline: 0;
    }
    .makeup-spooky.makeup-profile #profil_right .box_alcimek_all_mini:has(.box_profil_arany, .box_profil_l) > div {
      height: auto;
    }
    .makeup-spooky.makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l) .alcim :is(td:first-child, td:last-child),
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) > .users_box_sepa {
      display: none;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2)
        > :is(.box_profil_nev2, .box_profil_d2, .box_profil_s2, .box_profil_l2) {
      grid-row: 1;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2) > .box_profil_nev2 {
      grid-column: 1;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2) > .box_profil_d2 {
      grid-column: 2;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2) > .box_profil_s2 {
      grid-column: 3;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2) > .box_profil_l2 {
      grid-column: 4;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2) > div:empty:not([class^="box_profil_"]) {
      display: none;
    }
    .makeup-spooky.makeup-profile #profil_right .box_alcimek_all_mini:has(.box_profil_l) .box_profil_tipus {
      white-space: nowrap;
    }
    .makeup-spooky.makeup-site-page #main_all #main_tartalom :is(.fobox_all, .fobox_all_alone, .lista_all, .commentbox_all) {
      width: var(--makeup-spooky-panel-width);
    }
    .makeup-spooky.makeup-site-page #main_all #main_tartalom .box_forumtopic_all {
      width: calc(var(--makeup-spooky-panel-width) + 15px);
    }
    .makeup-spooky.makeup-site-page #main_tartalom :is(.fobox_fej, .fobox_fej_alone) {
      min-height: 40px;
      background-size: 100% auto;
    }
    .makeup-spooky.makeup-site-page {
      --makeup-forum-columns: minmax(0, 1fr) 78px 92px 245px;
      --makeup-request-columns: minmax(0, 1fr) 76px 60px 86px 104px 104px 90px;
    }
    .makeup-spooky.makeup-forum #main_tartalom :is(.fobox_fej, .lista_fej, .fobox_lab) {
      background-size: 100% 100%;
      background-repeat: no-repeat;
    }
    .makeup-spooky.makeup-forum .lista_all:has(.box_forum_tema) {
      background-color: #000;
    }
    .makeup-spooky.makeup-forum .lista_all:has(.box_forum_tema) > .lista_lab {
      height: 7px;
      background: url(https://static.ncore.pro/styles/spooky/fobox_lab.png) center / 100% 100% no-repeat;
    }
    .makeup-spooky.makeup-forum :is(.box_forum_utolso, .box_forum_utolso_txt) {
      text-align: right;
      padding-inline: 8px;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) .hsz_block:has(> .hsz_bal + .hsz_jobb_all) {
      display: grid;
      grid-template-columns: min(160px, 24%) minmax(0, 1fr);
      column-gap: 8px;
      margin-inline: 4px;
      overflow-wrap: anywhere;
      align-items: start;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) .hsz_block > .hsz_bal {
      width: 100%;
      margin: 0;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) .hsz_jobb_felso {
      min-height: 0;
      padding: 2px 0 6px;
      margin-bottom: 8px;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) .hsz_jobb_felso .hsz_jobb_felso_txt {
      flex: 1 1 140px;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) .hsz_jobb .hsz_jobb_comment {
      margin-inline: 0;
      margin-top: 0;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) :is(.hsz_jobb_edit, .hsz_jobb_edit_last) {
      margin-inline-start: 0;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] .szerkesztes_box > table,
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] .hsz_textarea {
      width: 100%;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] .textarea_fancy {
      box-sizing: border-box;
      width: 100%;
      height: 100%;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] .hsz_iconok_table {
      margin-inline: 0;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] > center {
      display: flex;
      justify-content: flex-end;
      padding: 14px 5px 4px;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] > center > br {
      display: none;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] .g_mehet {
      display: block;
      border: 0;
      padding: 0;
      background-size: 100% 100%;
      background-repeat: no-repeat;
      cursor: pointer;
    }
    .makeup-spooky.makeup-forum .forum_fobox_lab {
      background-size: 100% 100% !important;
      background-repeat: no-repeat !important;
    }
    .makeup-spooky.makeup-forum .box_alcimek_all:has(.box_forum_tema) {
      width: 100%;
      margin-inline: 0;
    }
    .makeup-spooky.makeup-forum .box_alcimek_all:has(.box_forum_tema) > div {
      box-sizing: border-box;
      height: auto;
    }
    .makeup-spooky.makeup-forum .box_alcimek_all:has(.box_forum_tema) .alcim :is(td:first-child, td:last-child) {
      display: none;
    }
    .makeup-spooky.makeup-forum .box_forum:has(.box_forum_tema_txt) {
      margin-inline: 0;
      border-block: 0;
      border-bottom: 1px solid #1f0d03;
    }
    .makeup-spooky.makeup-forum .box_forum > :is(.box_nagy_forum_right, .box_nagy2_forum_right) {
      box-shadow: none;
    }
    .makeup-spooky.makeup-forum .box_forum_tema_txt2,
    .makeup-spooky.makeup-forum .hsz_jobb_felso {
      width: 100%;
    }
    .makeup-spooky-requests #main_tartalom :is(.box_alcimek_all:has(.box_keres_nev), .box_keresek_all) {
      width: auto;
      margin-inline: 5px 3px;
    }
    .makeup-spooky-requests .box_alcimek_all:has(.box_keres_nev) {
      height: auto;
    }
    .makeup-spooky-requests .box_torrent_keresek:has(.box_nev_keres) {
      margin-inline: 0;
    }
    .makeup-spooky-requests .box_torrent_keresek > :is(.box_nagy, .box_nagy2) > .users_box_sepa {
      display: none;
    }
    .makeup-spooky-requests .box_nev_keres .torrent_txt_keres {
      float: none;
      width: auto;
    }
    .makeup-spooky-requests .box_ideje_keres {
      white-space: nowrap;
    }
    .makeup-spooky.makeup-list :is(#torrents1, #torrents2, .makeup-browser),
    .makeup-spooky.makeup-details #main_tartalom > :is(.fobox_all, .fobox_all_alone, .commentbox_all) {
      width: var(--makeup-spooky-panel-width);
    }
    .makeup-spooky :is(#torrents1, #details1, #details2) > .fobox_fej {
      height: 40px;
    }
    .makeup-spooky:is(.makeup-list, .makeup-details) {
      --makeup-cover: calc(96px + var(--makeup-spooky-extra) * 32 / 253);
      --makeup-type: 56px;
      --makeup-columns: minmax(0, 1fr) 83px 76px repeat(3, 36px);
    }
    .makeup-spooky.makeup-details #otherlist .box_alcimek_all_mini > div:first-child .alcim :is(td:first-child, td:last-child) {
      display: none;
    }
    .makeup-spooky.makeup-details #otherlist .box_alcimek_all_mini > div:first-child .alcim {
      white-space: nowrap;
    }
    .makeup-spooky.makeup-details .hsz_avatar img {
      display: block;
      max-width: 100%;
      height: auto;
    }
    .makeup-spooky.makeup-details .hsz_block + .hr_stuff {
      width: 100%;
    }
    .makeup-spooky.makeup-details #main_tartalom .commentbox_tartalom {
      background-repeat: repeat-y;
    }
    .makeup-spooky.makeup-details #main_tartalom :is(.commentbox_fej, .commentbox_lab) {
      background-size: 100% 100%;
      background-repeat: no-repeat;
    }
    .makeup-spooky.makeup-details .torrent_leiras {
      width: 750px;
      max-width: 100%;
    }
    .makeup-spooky.makeup-list .makeup-browser > :is(.box_alcimek_all, .box_torrent_all) {
      width: auto;
    }
    .makeup-spooky.makeup-list #main_tartalom .makeup-has-covers .makeup-cover {
      padding-top: 2px;
    }
    .makeup-spooky.makeup-list .makeup-entry > .box_torrent {
      margin-inline: 0;
    }
    .makeup-spooky.makeup-list .makeup-browser > .lista_fej.makeup-browser-header {
      min-height: 37px;
      padding-inline-start: 70px;
    }
    .makeup-list .makeup-browser > .makeup-browser-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 6px 12px;
      height: auto;
      min-height: 36px;
      padding: 5px 12px;
    }
    .makeup-browser-title {
      font-weight: 700;
    }
    .makeup-release-feedback:not(:empty) {
      margin: 4px 8px;
      text-align: right;
    }
    .makeup-release-filters {
      margin: 1px 8px 8px;
    }
    .makeup-release-filters summary {
      cursor: pointer;
      width: fit-content;
    }
    .makeup-release-filter-body {
      display: grid;
    }
    .makeup-release-filter-body > div {
      min-height: 0;
      overflow: clip;
    }
    @media (prefers-reduced-motion: no-preference) {
      :is(.makeup-release-filters, .makeup-blocklist-panel details)[open] > .makeup-release-filter-body {
        animation: makeup-open-filters 180ms ease-out;
      }
    }
    @keyframes makeup-open-filters {
      from { grid-template-rows: 0fr; }
      to { grid-template-rows: 1fr; }
    }
    .makeup-release-filter-fields {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: 6px 10px;
      margin-top: 6px;
    }
    .makeup-list {
      --makeup-filter-surface: #373737;
    }
    .makeup-default.makeup-list {
      --makeup-filter-surface: #454545;
      --makeup-filter-border: #777;
    }
    .makeup-spooky.makeup-list {
      --makeup-filter-surface: #36291f;
      --makeup-filter-border: #79513a;
    }
    .makeup-xmas.makeup-list {
      --makeup-filter-surface: #395638;
      --makeup-filter-border: #607758;
    }
    .makeup-release-filter-fields select.makeup-button option {
      background-color: var(--makeup-filter-surface);
    }
    .makeup-release-filter-fields select.makeup-button {
      color-scheme: dark;
      appearance: auto;
    }
    .makeup-series-filter-fields {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 10px;
      flex-basis: 100%;
    }
    .makeup-series-filter-fields[hidden] {
      display: none;
    }
    .makeup-release-filter-fields label[hidden] {
      display: none;
    }
    .makeup-release-filter-fields label {
      display: grid;
      gap: 3px;
    }
    .makeup-group-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
    }
    .makeup-group-info {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, max-content);
      align-items: center;
      padding-block: 5px;
    }
    .makeup-group-info > .siterank {
      display: flex;
      align-items: baseline;
      margin-inline: 8px 6px;
      gap: 4px;
      min-width: 0;
      max-width: 100%;
      white-space: nowrap;
    }
    .makeup-group-info > .makeup-group-actions {
      grid-column: 2;
      margin-inline: 0 8px;
    }
    .makeup-group-info > .siterank > span[title] {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .makeup-group-info > .siterank > .infolink {
      flex-shrink: 0;
    }
    .makeup-group-actions {
      white-space: nowrap;
      justify-content: flex-end;
    }
    .makeup-list button {
      cursor: pointer;
    }
    .makeup-button {
      color: inherit;
      background: color-mix(in srgb, currentColor 12%, transparent);
      border: 1px solid color-mix(in srgb, currentColor 45%, transparent);
      border-radius: 4px;
      font: inherit;
      font-weight: 700;
      padding: 4px 10px;
    }
    .makeup-hide-split {
      position: relative;
      display: inline-flex;
    }
    .makeup-hide-split > .makeup-button:first-child {
      border-start-end-radius: 0;
      border-end-end-radius: 0;
    }
    .makeup-hide-split > .makeup-button + .makeup-button {
      border-inline-start: 0;
      border-start-start-radius: 0;
      border-end-start-radius: 0;
    }
    .makeup-blocklist-panel {
      position: absolute;
      inset: calc(100% + 4px) 0 auto auto;
      z-index: 20;
      box-sizing: border-box;
      width: min(390px, 85vw);
      max-height: 55vh;
      overflow: auto;
      padding: 10px;
      color: inherit;
      background: var(--makeup-filter-surface);
      border: 1px solid var(--makeup-filter-border, color-mix(in srgb, currentColor 45%, transparent));
      border-radius: 4px;
    }
    .makeup-blocklist-panel:not([hidden]) {
      display: flex;
      flex-direction: column;
    }
    .makeup-blocklist-search {
      box-sizing: border-box;
      width: 100%;
      padding: 4px 6px;
      margin-bottom: 6px;
      color: inherit;
      background: transparent;
      border: 1px solid color-mix(in srgb, currentColor 45%, transparent);
    }
    .makeup-blocklist-panel ul {
      min-height: 0;
      max-height: 32vh;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 0;
      margin: 0 0 8px;
      list-style: none;
    }
    .makeup-blocklist-panel li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-block: 4px;
      overflow-wrap: anywhere;
    }
    .makeup-blocklist-panel li > span {
      min-width: 0;
      white-space: normal;
    }
    .makeup-blocklist-panel li > button {
      flex-shrink: 0;
      white-space: nowrap;
    }
    .makeup-blocklist-panel li[hidden] {
      display: none;
    }
    .makeup-blocklist-panel details {
      flex-shrink: 0;
    }
    .makeup-blocklist-panel textarea {
      box-sizing: border-box;
      display: block;
      width: 100%;
      margin-block: 6px;
      color: inherit;
      background: transparent;
    }
    .makeup-blocklist-panel :is(textarea, .makeup-blocklist-search) {
      background: color-mix(in srgb, var(--makeup-filter-surface) 83%, black);
      border: 1px solid var(--makeup-filter-border, color-mix(in srgb, currentColor 45%, transparent));
    }
    .makeup-blocklist-panel button[type="submit"] {
      display: block;
      margin-inline-start: auto;
    }
    .makeup-wide-blocklist-actions {
      padding: 3px 8px;
    }
    .makeup-blocklist-fallback > .makeup-blocklist-panel {
      text-align: left;
      font-weight: normal;
    }
    .makeup-blocklist-fallback {
      position: relative;
      text-align: right;
      padding: 4px;
    }
    .makeup-button:hover:not(:disabled),
    .makeup-button[aria-expanded="true"] {
      background: color-mix(in srgb, currentColor 22%, transparent);
    }
    .makeup-group:not(.makeup-filtering) .makeup-disc-hint {
      display: none;
    }
    .makeup-disc-hint {
      flex: none;
      margin-inline: 4px;
      cursor: help;
    }
    .makeup-button.makeup-filter-reset {
      font-size: 0.95em;
      padding: 3px 8px;
    }
    .makeup-button:disabled {
      cursor: default;
      opacity: 0.65;
    }
    .makeup-empty {
      padding: 8px;
    }
  `;
  const mobileBrowser = mobileEligible && mobileEnabled && !wideList;
  if (mobileBrowser) {
    style.textContent += `
    .makeup-mobile-card, .makeup-mobile-toolbar, .makeup-mobile-mode { display: none; }
    .makeup-mobile {
      --mobile-panel: var(--makeup-options-panel, #282828);
      --mobile-bg: color-mix(in srgb, var(--mobile-panel) 75%, black);
      --mobile-line: var(--makeup-options-border, #838383);
      --mobile-text: var(--makeup-mobile-native-text, #eee);
      --mobile-accent: var(--makeup-options-accent, #9abb74);
      --mobile-muted: color-mix(in srgb, var(--mobile-text) 76%, var(--mobile-panel));
      margin: 0;
      background: var(--mobile-bg);
      color: var(--mobile-text);
    }
    .makeup-mobile :is(#container, #container_in, #main, #main_all, #main_tartalom, #footer, #footer_bg, #torrents1, #torrents2, .makeup-browser) {
      width: 100% !important;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
      margin-inline: auto;
      background-image: none;
    }
    .makeup-mobile #main_tartalom {
      padding: 8px max(8px, env(safe-area-inset-right)) max(8px, env(safe-area-inset-bottom)) max(8px, env(safe-area-inset-left));
    }
    .makeup-mobile :is(#fej_fejlec_bg, #fej_fejlec, #menu_bg, #menu_all, #infosav, #footer, #footer_bg) { display: none; }
    .makeup-mobile:has(.makeup-mobile-search) #panel_stuff { display: none; }
    .makeup-mobile :is(.makeup-mobile-toolbar, .makeup-mobile-mode, .makeup-mobile-detail header) {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .makeup-mobile .makeup-mobile-toolbar {
      justify-content: space-between;
      position: sticky;
      top: 0;
      z-index: 20;
      background: var(--mobile-bg);
      padding: 4px 0;
    }
    .makeup-mobile-search { display: none; }
    .makeup-mobile .makeup-mobile-toolbar { flex-wrap: wrap; }
    .makeup-mobile .makeup-mobile-search {
      order: 1;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto;
      gap: 4px;
      width: 100%;
    }
    .makeup-mobile .makeup-mobile-search :is(input, button) {
      box-sizing: border-box;
      min-width: 0;
      min-height: 44px;
      border: 1px solid transparent;
      border-radius: 8px;
      color: var(--mobile-text);
      background: var(--mobile-panel);
      padding-inline: 8px;
      font: inherit;
    }
    .makeup-mobile .makeup-mobile-search input { font-size: 16px; }
    .makeup-mobile .makeup-mobile-search input::placeholder { color: var(--mobile-muted); }
    .makeup-mobile:has(.makeup-mobile-search) #kategoriak:not(.makeup-mobile-search-expanded) { display: none !important; }
    .makeup-mobile:has(.makeup-mobile-search) #torrents1:not(:has(.makeup-mobile-search-expanded)) > :not(.fobox_tartalom) { display: none; }
    .makeup-mobile:has(.makeup-mobile-search) #torrents1:not(:has(.makeup-mobile-search-expanded)) .fobox_tartalom {
      padding: 0;
      border: 0;
      background: transparent;
    }
    .makeup-mobile:has(.makeup-mobile-search) .makeup-browser > .makeup-browser-header { display: none; }
    .makeup-mobile .makeup-mobile-toolbar > .makeup-options { position: static; float: none; margin: 0; }
    .makeup-mobile .makeup-mobile-toolbar .makeup-options-panel {
      position: fixed;
      inset: 52px 8px auto;
      width: auto;
      max-width: none;
      max-height: calc(100dvh - 60px);
      overflow: auto;
      transform: none;
      translate: none;
      grid-template-columns: minmax(0, 1fr);
    }
    .makeup-mobile .makeup-view-controls { grid-area: auto; }
    .makeup-mobile .makeup-view-preview { display: none; }
    .makeup-mobile .makeup-mobile-mode { margin-block: 8px; flex-wrap: wrap; }
    .makeup-mobile :is(.makeup-mobile-toolbar, .makeup-mobile-mode, .makeup-mobile-detail) button {
      min-height: 44px;
    }
    .makeup-mobile :is(.makeup-mobile-toolbar, .makeup-mobile-mode, .makeup-mobile-detail) a { color: var(--mobile-text); }
    .makeup-mobile .makeup-mobile-mode [aria-pressed="true"] { outline: 2px solid var(--mobile-accent); }
    .makeup-mobile #torrents1 :is(.fobox_tartalom, .fobox_fej) { width: 100%; }
    .makeup-mobile :is(#table_torrcat, #kategoriak div[id$="_resz"] > table, #keresoresz) { width: 100% !important; }
    .makeup-mobile #kategoriak div[id$="_resz"] { width: 100%; }
    .makeup-mobile :is(#table_torrcat, #kategoriak div[id$="_resz"] > table) tr {
      display: grid;
      grid-template-columns: repeat(2, 32px minmax(0, 1fr));
      align-items: center;
    }
    .makeup-mobile :is(#table_torrcat, #kategoriak div[id$="_resz"] > table) td {
      width: auto;
      min-height: 44px;
      display: flex;
      align-items: center;
    }
    .makeup-mobile #kategoriak div[id$="_resz"] > table td:first-child { grid-column: 1 / -1; }
    .makeup-mobile #keresoresz tr { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
    .makeup-mobile #keresoresz tr:first-child > td:is(:nth-child(3), :nth-child(5), :nth-child(7)) { display: none; }
    .makeup-mobile #keresoresz :is(input:not([type="image"]), select) { min-height: 36px; max-width: 100%; }
    .makeup-mobile #kategoriak { max-width: 100%; overflow-x: auto; }
    .makeup-mobile .makeup-browser > .box_alcimek_all { display: none; }
    .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-browser > .box_torrent_all {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    @media (min-width: 480px) {
      .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-browser > .box_torrent_all {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    @media (min-width: 768px) {
      .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-browser > .box_torrent_all {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
    .makeup-mobile .makeup-browser > .box_torrent_all > :not(:has(> .makeup-mobile-card)) { grid-column: 1 / -1; }
    .makeup-mobile .makeup-group:not(:has(> .makeup-mobile-card)) .makeup-entry :is(.box_nagy, .box_nagy2) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .makeup-mobile .makeup-group:not(:has(> .makeup-mobile-card)) .makeup-entry .box_txt_ownfree {
      grid-column: 1 / -1;
    }
    .makeup-mobile .makeup-mobile-links { display: flex; flex-wrap: wrap; gap: 8px; }
    .makeup-mobile :is(.makeup-mobile-links a, .makeup-mobile-sort summary, .makeup-mobile-nav summary) {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      color: var(--mobile-text);
    }
    .makeup-mobile .makeup-browser .makeup-group:not([hidden]) { display: block; min-width: 0; }
    .makeup-mobile .makeup-group:has(> .makeup-mobile-card) > :not(.makeup-mobile-card) { display: none; }
    .makeup-mobile .makeup-mobile-card {
      display: grid;
      width: 100%;
      min-height: 66px;
      align-items: center;
      grid-template-columns: 44px minmax(0, 1fr) auto;
      gap: 8px;
      padding: 6px;
      border: 1px solid var(--mobile-line);
      border-radius: 12px;
      background: var(--mobile-panel);
      color: var(--mobile-text);
      font: inherit;
      font-size: 13px;
      text-align: start;
      overflow-wrap: anywhere;
      margin-block-end: 6px;
    }
    .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-mobile-card {
      grid-template-columns: minmax(0, 1fr);
      align-content: start;
      height: 100%;
      padding: 0;
      border: 0;
      background: transparent;
      margin: 0;
    }
    .makeup-mobile :is(.makeup-mobile-poster, .makeup-mobile-cover) {
      display: grid;
      place-items: center;
      width: 100%;
      aspect-ratio: 2 / 3;
      background: var(--mobile-bg);
      color: var(--mobile-accent);
      border-radius: 8px;
      overflow: hidden;
    }
    .makeup-mobile :is(.makeup-mobile-poster, .makeup-mobile-cover) img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .makeup-mobile .makeup-mobile-card small { display: block; margin-top: 4px; color: var(--mobile-muted); }
    .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-mobile-card {
      grid-template-rows: auto minmax(36px, auto);
    }
    .makeup-mobile .makeup-mobile-meta, .makeup-mobile .makeup-mobile-resolutions { color: var(--mobile-muted); }
    .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-mobile-resolutions { display: none; }
    .makeup-mobile .makeup-mobile-count { color: var(--mobile-accent); }
    .makeup-mobile:has(#pager_bottom) #pager_top { display: none; }
    .makeup-mobile .makeup-mobile-sort:not([open]) summary { min-height: 36px; }
    .makeup-mobile .makeup-mobile-detail {
      display: none;
      flex-direction: column;
    }
    .makeup-mobile .makeup-mobile-detail[open] { display: flex; }
    .makeup-mobile .makeup-mobile-detail > * { flex: none; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-film-links {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }
    .makeup-mobile .makeup-mobile-rating { color: var(--mobile-accent); font-weight: 700; }
    .makeup-mobile .makeup-mobile-film-links :is(button, a) {
      min-height: 44px;
      border-radius: 999px;
      border: 1px solid color-mix(in srgb, var(--mobile-line) 55%, transparent);
      background: transparent;
      padding-inline: 10px;
      font: inherit;
      color: var(--mobile-text);
    }
    .makeup-mobile .makeup-mobile-overview {
      background: var(--mobile-panel);
      padding: 10px;
      border-radius: 8px;
      margin: 0 0 12px;
      line-height: 1.5;
    }
    .makeup-mobile .makeup-mobile-overview[hidden] { display: none; }
    .makeup-mobile .makeup-mobile-overview dl { margin: 0; }
    .makeup-mobile .makeup-mobile-overview dt { color: var(--mobile-accent); }
    .makeup-mobile .makeup-mobile-overview dd { margin: 0 0 6px; }
    .makeup-mobile .makeup-mobile-detail-nav {
      position: sticky;
      bottom: 0;
      margin-top: auto;
      display: flex;
      justify-content: space-around;
      align-items: center;
      background: var(--mobile-bg);
      border-top: 1px solid color-mix(in srgb, var(--mobile-line) 40%, transparent);
    }
    .makeup-mobile .makeup-mobile-detail-nav a { display: grid; place-items: center; min-height: 48px; }
    .makeup-mobile .makeup-mobile-release-title { display: block; font-size: 13px; font-weight: 600; }
    .makeup-mobile .makeup-mobile-release .makeup-mobile-release-name {
      font-weight: normal;
      font-size: 11px;
      color: var(--mobile-muted);
    }
    .makeup-mobile .makeup-mobile-card strong {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
      overflow: hidden;
    }
    .makeup-mobile[data-makeup-mobile-mode="compact"] .makeup-mobile-card::after { content: "›"; }
    .makeup-mobile .makeup-mobile-mode svg { width: 14px; height: 14px; vertical-align: middle; }
    .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-mobile-card small { margin: 0; }
    .makeup-mobile .makeup-mobile-detail {
      position: fixed;
      inset: 0;
      box-sizing: border-box;
      margin: 0 auto;
      width: min(100%, 700px);
      max-width: none;
      height: 100%;
      max-height: none;
      overflow: auto;
      padding: max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
      border: 0;
      background: var(--mobile-bg);
      color: var(--mobile-text);
    }
    .makeup-mobile-detail::backdrop { background: #000a; }
    .makeup-mobile .makeup-mobile-detail header { display: block; margin-bottom: 12px; }
    .makeup-mobile :is(.makeup-mobile-detail-bar, .makeup-mobile-media, .makeup-mobile-release-bar) {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .makeup-mobile .makeup-mobile-detail-bar { min-height: 48px; color: var(--mobile-accent); font-weight: 700; }
    .makeup-mobile .makeup-mobile-detail-bar button { min-width: 44px; border: 0; background: transparent; }
    .makeup-mobile .makeup-mobile-hero {
      aspect-ratio: 16 / 9;
      overflow: hidden;
      border-radius: 12px 12px 0 0;
      background: var(--mobile-panel);
    }
    .makeup-mobile .makeup-mobile-hero img { width: 100%; height: 100%; object-fit: cover; object-position: center 33%; }
    .makeup-mobile .makeup-mobile-media {
      padding: 8px;
      background: var(--mobile-panel);
      border-radius: 0 0 12px 12px;
      align-items: start;
    }
    .makeup-mobile .makeup-mobile-media p { color: var(--mobile-muted); margin: 4px 0; }
    .makeup-mobile .makeup-mobile-media a { display: inline-flex; min-height: 44px; align-items: center; }
    .makeup-mobile .makeup-mobile-release-bar { flex-wrap: wrap; }
    .makeup-mobile .makeup-mobile-release-bar h3 { margin: 0 auto 0 0; font-size: 15px; }
    .makeup-mobile .makeup-mobile-release-bar strong { color: var(--mobile-muted); font-weight: normal; }
    .makeup-mobile .makeup-mobile-release-tools { display: block; flex-basis: 100%; }
    .makeup-mobile .makeup-mobile-release-tools > summary { min-height: 44px; align-content: center; color: var(--mobile-accent); }
    .makeup-mobile .makeup-mobile-release-tools > div { flex-basis: 100%; background: var(--mobile-panel); border-radius: 8px; padding: 4px; }
    .makeup-mobile .makeup-mobile-release-tools .siterank { display: none; }
    .makeup-mobile .makeup-mobile-bookmark { min-width: 44px; border: 0; background: transparent; }
    .makeup-mobile .makeup-mobile-bookmark svg { width: 17px; height: 17px; stroke: currentColor; fill: none; }
    .makeup-mobile .makeup-mobile-detail h2 { font-size: 17px; overflow-wrap: anywhere; }
    .makeup-mobile .makeup-mobile-cover { width: 76px; flex: none; }
    .makeup-mobile .makeup-mobile-bucket {
      background: var(--mobile-panel);
      border-radius: 8px;
      margin: 8px 0;
      padding-inline: 8px;
    }
    .makeup-mobile .makeup-mobile-bucket summary { padding-block: 14px; color: var(--mobile-accent); }
    .makeup-mobile .makeup-mobile-release {
      display: block;
      padding: 12px 0;
      border-top: 1px solid var(--mobile-line);
      overflow-wrap: anywhere;
      line-height: 1.4;
    }
    .makeup-mobile .makeup-mobile-release-item {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: 6px;
    }
    .makeup-mobile .makeup-mobile-release small { display: block; opacity: .8; }
    .makeup-mobile .makeup-mobile-detail .makeup-group-info { display: block; }
    .makeup-mobile .makeup-mobile-detail .makeup-group-actions { float: none; flex-wrap: wrap; }
    .makeup-mobile .makeup-mobile-detail .makeup-blocklist-panel { max-width: calc(100vw - 32px); }

    .makeup-mobile-detail .makeup-mobile-native-entries { display: none; }

    /* Mobile-only presentation; retain native actions and desktop layout. */
    .makeup-mobile { overflow-x: clip; }
    .makeup-mobile :is(.makeup-mobile-toolbar, .makeup-mobile-mode, .makeup-mobile-sort, .makeup-mobile-card, .makeup-mobile-detail) [hidden],
    .makeup-mobile :is(.makeup-group, .makeup-empty, .makeup-blocklist-fallback)[hidden] { display: none !important; }
    .makeup-mobile .makeup-mobile-toolbar {
      padding: max(6px, env(safe-area-inset-top)) 0 8px;
      gap: 6px;
      border-bottom: 1px solid color-mix(in srgb, var(--mobile-line) 50%, transparent);
    }
    .makeup-mobile .makeup-mobile-toolbar > a {
      font-size: 15px;
      font-weight: 700;
      color: var(--mobile-accent);
      margin-inline-end: auto;
    }
    .makeup-mobile .makeup-mobile-mode {
      order: 2;
      width: 100%;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
      margin: 0;
    }
    .makeup-mobile .makeup-mobile-mode button {
      border: 1px solid var(--mobile-line);
      border-radius: 6px;
      background: var(--mobile-panel);
      color: var(--mobile-text);
      font: inherit;
    }
    .makeup-mobile .makeup-mobile-mode button[aria-pressed="true"] {
      outline: none;
      color: var(--mobile-accent);
      border-color: var(--mobile-accent);
      background: color-mix(in srgb, var(--mobile-panel) 86%, var(--mobile-accent));
    }
    .makeup-mobile .makeup-mobile-mode svg { width: 18px; height: 18px; margin-inline-end: 4px; }
    .makeup-mobile .makeup-mobile-toolbar .makeup-view-choices,
    .makeup-mobile .makeup-mobile-toolbar .makeup-view-controls > h2:first-child { display: none; }
    .makeup-mobile .makeup-mobile-toolbar .makeup-options-panel {
      inset: max(52px, calc(env(safe-area-inset-top) + 52px)) 8px auto;
      max-height: calc(100dvh - 70px);
    }
    .makeup-mobile .makeup-mobile-toolbar .makeup-toggle { min-width: 44px; }
    .makeup-mobile .makeup-mobile-sort { margin: 4px 0; }
    .makeup-mobile .makeup-mobile-card { box-sizing: border-box; cursor: pointer; border-radius: 8px; }
    .makeup-mobile .makeup-mobile-card:focus-visible,
    .makeup-mobile .makeup-mobile-mode button:focus-visible,
    .makeup-mobile .makeup-mobile-detail :is(button, a, summary):focus-visible {
      outline: 2px solid var(--mobile-accent);
      outline-offset: -2px;
    }
    .makeup-mobile .makeup-mobile-card > span:last-child { min-width: 0; }
    .makeup-mobile .makeup-mobile-poster { position: relative; }
    .makeup-mobile :is(.makeup-mobile-poster, .makeup-mobile-cover) img { object-fit: contain; }
    .makeup-mobile .makeup-mobile-poster > img[hidden] { display: none; }
    .makeup-mobile .makeup-mobile-poster > span, .makeup-mobile .makeup-mobile-poster > img { grid-area: 1 / 1; }
    .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-mobile-card {
      grid-template-rows: auto 1fr;
      background: var(--mobile-panel);
      padding: 5px;
      gap: 6px;
    }
    .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-mobile-card > span:last-child {
      padding: 0 3px 4px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-mobile-card strong {
      -webkit-line-clamp: 2;
      min-height: 2.6em;
      line-height: 1.3;
    }
    .makeup-mobile[data-makeup-mobile-mode="compact"] .makeup-mobile-card { grid-template-columns: 58px minmax(0, 1fr) auto; }
    .makeup-mobile .makeup-mobile-card .makeup-mobile-score { color: var(--mobile-accent); font-weight: 600; }
    .makeup-mobile .makeup-mobile-detail {
      width: min(100%, 760px);
      height: 100dvh;
      overscroll-behavior: contain;
      background: var(--mobile-bg);
    }
    .makeup-mobile:has(.makeup-mobile-detail[open]) { overflow: hidden; }
    .makeup-mobile .makeup-mobile-detail-bar {
      position: sticky;
      top: 0;
      z-index: 2;
      background: var(--mobile-bg);
      border-bottom: 1px solid var(--mobile-line);
      margin-bottom: 8px;
    }
    .makeup-mobile .makeup-mobile-media {
      border-radius: 8px;
      padding: 12px;
      gap: 12px;
      align-items: flex-start;
    }
    .makeup-mobile .makeup-mobile-media > div:last-child { min-width: 0; }
    .makeup-mobile .makeup-mobile-media h2 { margin: 0 0 6px; line-height: 1.3; }
    .makeup-mobile .makeup-mobile-cover { width: clamp(88px, 28vw, 128px); }
    .makeup-mobile .makeup-mobile-film-links { margin-top: 6px; }
    .makeup-mobile .makeup-mobile-film-links :is(button, a) { border-radius: 6px; }
    .makeup-mobile .makeup-mobile-bucket summary { min-height: 44px; box-sizing: border-box; }
    .makeup-mobile .makeup-mobile-release-tools > summary { cursor: pointer; }
    .makeup-mobile .makeup-mobile-release-tools > div { min-width: 0; max-width: 100%; }
    .makeup-mobile .makeup-mobile-release-bar { align-items: center; }
    .makeup-mobile .makeup-mobile-release-bar button {
      color: var(--mobile-text);
      border: 1px solid var(--mobile-line);
      border-radius: 6px;
      background: var(--mobile-panel);
      font: inherit;
      padding-inline: 8px;
    }
    .makeup-mobile .makeup-mobile-release-item { align-items: start; }
    .makeup-mobile .makeup-mobile-release-name { overflow-wrap: anywhere; }
    .makeup-mobile .makeup-mobile-release-facts { color: var(--mobile-muted); margin-top: 4px; }
    .makeup-mobile .makeup-mobile-detail-nav { padding-bottom: env(safe-area-inset-bottom); }
    .makeup-mobile .makeup-mobile-nav[open] { flex-basis: 100%; }
    .makeup-mobile .makeup-mobile-nav .makeup-mobile-links {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      padding: 6px;
      background: var(--mobile-panel);
      border-radius: 6px;
    }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-release-tools[hidden] { display: none; }
    .makeup-mobile-preferences { display: none; }
    .makeup-mobile .makeup-mobile-preferences { display: grid; gap: 6px; margin-block: 4px; }
    .makeup-mobile .makeup-mobile-preferences h2 { margin: 4px 0; }
    .makeup-mobile .makeup-mobile-preferences label {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 36px;
      color: var(--mobile-text);
    }
    .makeup-mobile .makeup-mobile-preferences select {
      min-width: 90px;
      min-height: 36px;
      margin-inline-start: auto;
      color: var(--mobile-text);
      background: var(--mobile-panel);
      border: 1px solid var(--mobile-line);
      border-radius: 4px;
      font: inherit;
    }
    .makeup-mobile[data-makeup-mobile-sticky="off"] .makeup-mobile-toolbar { position: static; }
    .makeup-mobile[data-makeup-mobile-rating="off"] .makeup-mobile-card .makeup-mobile-score,
    .makeup-mobile[data-makeup-mobile-count="off"] .makeup-mobile-card .makeup-mobile-count,
    .makeup-mobile[data-makeup-mobile-resolutions="off"] .makeup-mobile-card .makeup-mobile-resolutions { display: none; }
    @media (min-width: 400px) {
      .makeup-mobile[data-makeup-mobile-mode="grid"][data-makeup-mobile-poster="small"] .makeup-browser > .box_torrent_all {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    @media (min-width: 768px) {
      .makeup-mobile[data-makeup-mobile-mode="grid"][data-makeup-mobile-poster="small"] .makeup-browser > .box_torrent_all {
        grid-template-columns: repeat(5, minmax(0, 1fr));
      }
      .makeup-mobile[data-makeup-mobile-mode="grid"][data-makeup-mobile-poster="large"] .makeup-browser > .box_torrent_all {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    @media (min-width: 480px) and (max-width: 767px) {
      .makeup-mobile[data-makeup-mobile-mode="grid"][data-makeup-mobile-poster="large"] .makeup-browser > .box_torrent_all {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    .makeup-mobile :is(#pager_top, #pager_bottom) { white-space: normal; line-height: 2; overflow-wrap: anywhere; max-width: 100%; }
    .makeup-mobile :is(#pager_top, #pager_bottom) a { display: inline-flex; align-items: center; min-height: 44px; padding-inline: 5px; }
    .makeup-mobile .makeup-mobile-no-releases { color: var(--mobile-muted); padding: 12px; }
    .makeup-mobile .makeup-mobile-overview p { white-space: pre-line; overflow-wrap: anywhere; }
    /* App shell and semantic component surfaces. */
    .makeup-mobile-bottom, .makeup-mobile-filter-header, .makeup-mobile-trigger-icon, .makeup-mobile-filter-backdrop { display: none; }
    .makeup-mobile {
      --mobile-surface: color-mix(in srgb, var(--mobile-panel) 92%, var(--mobile-bg));
      --mobile-border: color-mix(in srgb, var(--mobile-line) 32%, transparent);
    }
    .makeup-mobile :is(#container, #container_in, #main, #main_all, #main_tartalom) { overflow: visible; }
    .makeup-mobile #main_tartalom { padding-bottom: calc(76px + env(safe-area-inset-bottom)); }
    .makeup-mobile .makeup-mobile-toolbar {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 44px 44px;
      gap: 7px;
      z-index: 40;
      border-bottom: 0;
      padding-bottom: 8px;
    }
    .makeup-mobile .makeup-mobile-brand { grid-column: 1; display: flex; align-items: center; gap: 7px; min-width: 0; font-size: 13px; line-height: 1.2; text-decoration: none; }
    .makeup-mobile .makeup-mobile-brand-mark { display: grid; place-items: center; width: 35px; height: 35px; flex: none; border-radius: 9px; background: var(--mobile-panel); color: var(--mobile-accent); font-weight: 800; }
    .makeup-mobile .makeup-mobile-toolbar > .makeup-mobile-action { grid-column: 2; grid-row: 1; }
    .makeup-mobile .makeup-mobile-toolbar > .makeup-options { grid-column: 3; grid-row: 1; width: 44px; margin: 0; }
    .makeup-mobile :is(.makeup-mobile-action, .makeup-mobile-toolbar > .makeup-options > .makeup-toggle) {
      box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      min-width: 44px; min-height: 44px; padding: 8px; margin: 0; font: inherit; color: var(--mobile-text);
      background: var(--mobile-surface); border: 1px solid var(--mobile-border); border-radius: 10px;
      cursor: pointer; box-shadow: none; text-shadow: none;
    }
    .makeup-mobile :is(.makeup-mobile-action, .makeup-mobile-bottom, .makeup-mobile-detail-nav, .makeup-mobile-bucket summary, .makeup-mobile-release-tools summary) svg,
    .makeup-mobile .makeup-mobile-trigger-icon { width: 20px; height: 20px; flex: none; }
    .makeup-mobile .makeup-mobile-trigger-icon { display: block; }
    .makeup-mobile .makeup-mobile-trigger-label { display: none; }
    .makeup-mobile .makeup-mobile-search { grid-column: 1 / -1; grid-template-columns: minmax(0,1fr) 44px 44px; order: 0; gap: 6px; }
    .makeup-mobile .makeup-mobile-search input { font-size: 16px; border: 1px solid var(--mobile-border); border-radius: 10px; padding-inline: 10px; }
    .makeup-mobile .makeup-mobile-mode { grid-column: 1 / -1; grid-template-columns: repeat(2,minmax(0,1fr)) 44px; gap: 6px; }
    .makeup-mobile .makeup-mobile-mode > button { display: inline-flex; justify-content: center; align-items: center; gap: 4px; min-width: 0; width: 100%; padding: 5px; font-size: 12px; border-radius: 9px; }
    .makeup-mobile .makeup-mobile-bottom:not([hidden]) { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); position: fixed; z-index: 45; inset: auto 0 0; background: var(--mobile-bg); border-top: 1px solid var(--mobile-border); padding: 4px 5px max(4px,env(safe-area-inset-bottom)); }
    .makeup-mobile .makeup-mobile-bottom > :is(a,button), .makeup-mobile .makeup-mobile-detail-nav > a { display: flex; flex-direction: column; align-items: center; justify-content: center; min-width: 0; min-height: 48px; gap: 4px; border: 0; background: transparent; color: var(--mobile-muted); font: inherit; font-size: 11px; text-decoration: none; }
    .makeup-mobile .makeup-mobile-bottom > [aria-current] { color: var(--mobile-accent); font-weight: 700; }
    .makeup-mobile .makeup-mobile-sheet { box-sizing: border-box; position: fixed; inset: auto 0 0; margin: 0 auto; width: min(100%,560px); max-width: 100%; max-height: 82dvh; overflow: auto; padding: 14px; background: var(--mobile-bg); color: var(--mobile-text); border: 1px solid var(--mobile-border); border-radius: 18px 18px 0 0; }
    .makeup-mobile .makeup-mobile-sheet:not([open]) { display: none; }
    .makeup-mobile .makeup-mobile-sheet::backdrop { background: rgb(0 0 0 / .55); }
    .makeup-mobile .makeup-mobile-sheet header, .makeup-mobile .makeup-mobile-filter-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
    .makeup-mobile :is(.makeup-mobile-sheet,.makeup-mobile-filter-header) h2 { margin: 0; font-size: 18px; }
    .makeup-mobile .makeup-mobile-sheet .makeup-mobile-links { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 7px; padding: 0; }
    .makeup-mobile .makeup-mobile-sheet .makeup-mobile-links a { display: flex; align-items: center; min-height: 44px; padding: 8px; border: 1px solid var(--mobile-border); border-radius: 9px; background: var(--mobile-surface); color: var(--mobile-text); text-decoration: none; overflow-wrap: anywhere; }
    .makeup-mobile:has(.makeup-mobile-search):not(.makeup-mobile-filters-open) #torrents1 { display: none !important; }
    .makeup-mobile.makeup-mobile-filters-open #torrents1 { position: fixed; inset: auto 0 0; width: 100% !important; max-height: 82dvh; box-sizing: border-box; z-index: 61; background: var(--mobile-panel); border-radius: 16px 16px 0 0; overflow-y: auto; padding: 12px; }
    .makeup-mobile .makeup-mobile-filter-header { display: none; }
    .makeup-mobile.makeup-mobile-filters-open .makeup-mobile-filter-header { display: flex; }
    .makeup-mobile.makeup-mobile-filters-open .makeup-mobile-filter-backdrop:not([hidden]) { display: block; position: fixed; inset: 0; z-index: 60; background: rgb(0 0 0 / .6); border: 0; width: 100%; height: 100%; }
    .makeup-mobile.makeup-mobile-filters-open #torrents1 :is(input:not([type="checkbox"],[type="radio"],[type="image"]),select) { background: var(--mobile-bg); color: var(--mobile-text); border: 1px solid var(--mobile-border); border-radius: 6px; }
    .makeup-mobile #torrents1 .fobox_fej { display: none; }
    .makeup-mobile .makeup-browser :is(.lista_fej,.lista_fej_t,.lista_fej_b,.lista_lab) { display: none; }
    .makeup-mobile .makeup-browser { border: 0; background: none; }
    .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-mobile-card { border: 1px solid var(--mobile-border); border-radius: 10px; padding: 4px; gap: 4px; }
    .makeup-mobile[data-makeup-mobile-mode="grid"] .makeup-mobile-card strong { min-height: 0; font-size: 12px; line-height: 1.3; }
    .makeup-mobile .makeup-mobile-card small { font-size: 11px; line-height: 1.3; margin: 0; }
    .makeup-mobile .makeup-mobile-card .makeup-mobile-score, .makeup-mobile .makeup-mobile-detail .makeup-mobile-score { display: inline-flex; align-items: center; gap: 5px; font-size: 12px; color: var(--mobile-text); font-weight: 600; }
    .makeup-mobile .makeup-mobile-imdb { display: inline-block; font: 800 10px/1.2 Arial,sans-serif; padding: 2px 4px; border-radius: 3px; background: #f5c518; color: #141414; }
    .makeup-mobile[data-makeup-mobile-rating="off"] .makeup-mobile-card .makeup-mobile-score { display: none; }
    .makeup-mobile .makeup-mobile-detail { gap: 10px; padding: 10px 12px max(12px,env(safe-area-inset-bottom)); }
    .makeup-mobile .makeup-mobile-detail-bar { margin: 0; padding-bottom: 6px; gap: 10px; }
    .makeup-mobile .makeup-mobile-detail header { margin: 0; }
    .makeup-mobile .makeup-mobile-media { border: 1px solid var(--mobile-border); border-radius: 12px; gap: 10px; padding: 10px; }
    .makeup-mobile .makeup-mobile-film-links :is(button,a) { display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-height: 40px; padding: 6px 9px; border: 1px solid var(--mobile-border); border-radius: 8px; background: var(--mobile-bg); text-decoration: none; }
    .makeup-mobile .makeup-mobile-film-links svg { width: 17px; height: 17px; }
    .makeup-mobile .makeup-mobile-release-bar { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 7px; }
    .makeup-mobile .makeup-mobile-release-bar > strong { grid-column: 1 / -1; font-size: 12px; }
    .makeup-mobile .makeup-mobile-release-tools { grid-column: 1 / -1; padding: 8px; background: var(--mobile-surface); border: 1px solid var(--mobile-border); border-radius: 10px; }
    .makeup-mobile .makeup-mobile-release-tools summary { display: flex; align-items: center; gap: 7px; min-height: 36px; cursor: pointer; }
    .makeup-mobile .makeup-mobile-release-tools > div { background: none; }
    .makeup-mobile .makeup-mobile-bucket { border: 1px solid var(--mobile-border); border-radius: 12px; padding: 0 8px; background: var(--mobile-surface); }
    .makeup-mobile .makeup-mobile-bucket summary { display: flex; align-items: center; gap: 8px; padding: 10px 3px; list-style: none; cursor: pointer; color: var(--mobile-text); }
    .makeup-mobile .makeup-mobile-bucket summary::-webkit-details-marker { display: none; }
    .makeup-mobile .makeup-mobile-bucket summary strong { flex: 1; }
    .makeup-mobile .makeup-mobile-bucket[open] summary svg { transform: rotate(90deg); }
    .makeup-mobile .makeup-mobile-bucket-count { color: var(--mobile-accent); background: var(--mobile-bg); border-radius: 6px; padding: 3px 8px; }
    .makeup-mobile .makeup-mobile-release-item { background: var(--mobile-bg); border: 1px solid var(--mobile-border); border-radius: 8px; padding: 5px 8px; margin-bottom: 7px; }
    .makeup-mobile .makeup-mobile-release { border: 0; padding: 7px 0; text-decoration: none; }
    .makeup-mobile .makeup-mobile-release-tags { display: flex; flex-wrap: wrap; gap: 4px; margin: 5px 0; }
    .makeup-mobile .makeup-mobile-release-tags > span { border: 1px solid var(--mobile-border); color: var(--mobile-accent); border-radius: 4px; padding: 2px 5px; font-size: 10px; }
    .makeup-mobile .makeup-mobile-bookmark { min-width: 44px; border: 1px solid var(--mobile-border); border-radius: 8px; }
    .makeup-mobile .makeup-mobile-detail-nav { flex-shrink: 0; }
    .makeup-mobile .makeup-mobile-detail .makeup-release-filter-fields { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; }
    .makeup-mobile .makeup-mobile-detail .makeup-series-filter-fields { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; }
    .makeup-mobile .makeup-mobile-detail .makeup-series-filter-fields[hidden] { display: none; }
    .makeup-mobile .makeup-mobile-detail .makeup-release-filter-fields select { width: 100%; min-width: 0; min-height: 40px; }
    .makeup-mobile .makeup-mobile-detail .makeup-group-actions { justify-content: flex-start; }
    .makeup-mobile .makeup-mobile-detail .makeup-release-bar > button { grid-column: 2; grid-row: 1; font-size: 11px; }
    .makeup-mobile .makeup-mobile-detail .makeup-release-bar > h3 { grid-column: 1; grid-row: 1; margin: 0; }
    /* Explicit mobile grid placement overrides native navigation and form styles. */
    .makeup-mobile #main_tartalom > .makeup-mobile-toolbar {
      display: grid !important; grid-template-columns: minmax(0,1fr) 44px 44px !important;
      grid-template-areas: "brand nav settings" "search search search" "mode mode mode";
      width: 100%; box-sizing: border-box;
    }
    .makeup-mobile .makeup-mobile-toolbar > .makeup-mobile-brand { grid-area: brand; }
    .makeup-mobile .makeup-mobile-toolbar > .makeup-mobile-action { grid-area: nav; }
    .makeup-mobile .makeup-mobile-toolbar > .makeup-mobile-settings-anchor { grid-area: settings; position: static !important; float: none !important; width: 44px !important; margin: 0 !important; }
    .makeup-mobile .makeup-mobile-toolbar > .makeup-mobile-search { grid-area: search; display: grid !important; margin: 0; }
    .makeup-mobile .makeup-mobile-toolbar > .makeup-mobile-mode { grid-area: mode; display: grid !important; grid-template-columns: minmax(0,1fr) minmax(0,1fr) 44px !important; }
    .makeup-mobile .makeup-mobile-mode > button { min-width: 0 !important; width: 100% !important; }
    .makeup-mobile[data-makeup-mobile-mode="grid"][data-makeup-mobile-poster="small"] .makeup-browser > .box_torrent_all { grid-template-columns: repeat(3,minmax(0,1fr)); }
    .makeup-mobile[data-makeup-mobile-mode="grid"][data-makeup-mobile-poster="medium"] .makeup-browser > .box_torrent_all { grid-template-columns: repeat(2,minmax(0,1fr)); }
    .makeup-mobile[data-makeup-mobile-mode="grid"][data-makeup-mobile-poster="large"] .makeup-browser > .box_torrent_all { grid-template-columns: minmax(0,1fr); }
    @media (min-width: 600px) {
      .makeup-mobile[data-makeup-mobile-mode="grid"][data-makeup-mobile-poster="small"] .makeup-browser > .box_torrent_all { grid-template-columns: repeat(4,minmax(0,1fr)); }
      .makeup-mobile[data-makeup-mobile-mode="grid"][data-makeup-mobile-poster="medium"] .makeup-browser > .box_torrent_all { grid-template-columns: repeat(3,minmax(0,1fr)); }
      .makeup-mobile[data-makeup-mobile-mode="grid"][data-makeup-mobile-poster="large"] .makeup-browser > .box_torrent_all { grid-template-columns: repeat(2,minmax(0,1fr)); }
    }
    .makeup-mobile-apply-filters { display: none; }
    .makeup-mobile #kereses_mezo .makeup-mobile-apply-filters { display: flex; width: 100%; margin-top: 12px; background: var(--mobile-accent); color: var(--mobile-bg); }
    .makeup-mobile #kereses_mezo input[type="image"] { display: none; }
    .makeup-mobile .makeup-mobile-rating-link { display: inline-flex; text-decoration: none; }
    .makeup-mobile .makeup-mobile-release-bar { display: grid !important; grid-template-columns: minmax(0,1fr) auto; }
    .makeup-mobile .makeup-mobile-release-bar > h3 { grid-column: 1; grid-row: 1; }
    .makeup-mobile .makeup-mobile-release-bar > button:not(.makeup-mobile-retry) { grid-column: 2; grid-row: 1; width: auto !important; }
    .makeup-mobile .makeup-mobile-release-bar > .makeup-mobile-retry { grid-column: 1 / -1; }
    .makeup-mobile .makeup-mobile-bottom > button { border: 0; border-radius: 0; background: transparent; }
    .makeup-mobile .makeup-mobile-nav .makeup-mobile-links a { min-height: 44px; box-sizing: border-box; padding: 6px 10px; }
    .makeup-mobile .makeup-mobile-toolbar .makeup-options-panel { max-height: 78dvh; border-radius: 12px; }
    .makeup-mobile .makeup-mobile-preferences label { min-height: 32px; }
    .makeup-mobile .makeup-mobile-preferences { gap: 3px; }
    /* Reference detail layout: a compact app bar, soft surfaces and a single release toolbar. */
    .makeup-mobile .makeup-mobile-detail {
      --detail-surface: color-mix(in srgb, var(--mobile-panel) 92%, var(--mobile-bg));
      --detail-divider: color-mix(in srgb, var(--mobile-text) 10%, transparent);
      padding: 8px 12px 0; gap: 10px; height: 100dvh;
      font: 400 14px/1.35 system-ui, sans-serif;
    }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-detail-bar {
      display: grid; grid-template-columns: 36px minmax(0,1fr) 36px;
      min-height: 44px; gap: 6px; border: 0; padding: 0; margin: 0;
      font-size: 15px; color: var(--mobile-text);
    }
    .makeup-mobile .makeup-mobile-detail-bar > span { color: var(--mobile-accent); }
    .makeup-mobile .makeup-mobile-detail-bar > button,
    .makeup-mobile .makeup-mobile-detail-settings > .makeup-toggle {
      box-sizing: border-box; display: grid; place-items: center;
      min-width: 36px!important; width: 36px!important; min-height: 40px!important;
      padding: 0!important; margin: 0!important; border: 0!important;
      background: transparent!important; box-shadow: none!important; color: var(--mobile-text);
    }
    .makeup-mobile .makeup-mobile-detail-settings { position: static!important; width: 36px!important; float: none!important; margin: 0!important; }
    .makeup-mobile .makeup-mobile-detail-settings .makeup-options-panel { position: fixed!important; inset: 52px 12px auto!important; width: auto!important; max-height: 80dvh; overflow-y: auto; z-index: 20; }
    .makeup-mobile .makeup-mobile-detail header { display: grid; gap: 6px; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-hero { position: relative; border-radius: 12px 12px 4px 4px; background: var(--detail-surface); aspect-ratio: 16/9; }
    .makeup-mobile .makeup-mobile-hero-fallback img { width: 100%; height: 100%; object-fit: cover; filter: blur(15px); transform: scale(1.13); opacity: .78; }
    .makeup-mobile .makeup-mobile-hero-fallback::after { content: ''; position: absolute; inset: 0; background: linear-gradient(0deg,color-mix(in srgb,var(--mobile-bg) 55%,transparent),transparent); pointer-events: none; }
    .makeup-mobile .makeup-mobile-hero-save { position: absolute; top: 10px; right: 10px; z-index: 1; border-radius: 50%; min-width: 40px; min-height: 40px; background: var(--mobile-bg); border: 0; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-media {
      display: grid; grid-template-columns: 82px minmax(0,1fr); align-items: start;
      gap: 10px; padding: 9px; border: 0; border-radius: 4px 4px 12px 12px; background: var(--detail-surface);
    }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-media:not(:has(.makeup-mobile-cover)) { grid-template-columns: 1fr; border-radius: 12px; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-cover { width: 100%; aspect-ratio: 2/3; border-radius: 9px; overflow: hidden; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-metadata { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-media h2 { font-size: 19px; line-height: 1.18; margin: 0; font-weight: 650; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-media p { font-size: 13px; margin: 0; line-height: 1.3; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-rating-link { min-height: 0; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-film-links { display: flex; flex-wrap: wrap; gap: 6px; margin: 2px 0 0; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-film-links :is(button,a) {
      min-height: 30px!important; min-width: 0!important; width: auto!important; padding: 3px 11px!important;
      border: 1px solid var(--detail-divider); border-radius: 999px; background: transparent;
      color: var(--mobile-text); font-size: 12px;
    }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-film-links svg { display: none; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-release-bar {
      display: grid!important; grid-template-columns: minmax(0,1fr) auto 36px; align-items: center; gap: 6px;
    }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-release-bar > h3 { grid-area: 1/1; font-size: 15px; margin: 0; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-release-bar > strong { grid-area: 1/2; font-size: 12px; text-align: right; max-width: 155px; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-release-bar > button:not(.makeup-mobile-retry) {
      grid-area: 1/3; min-width: 36px!important; width: 36px!important; min-height: 40px; padding: 0; background: transparent; border: 0;
    }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-release-bar > .makeup-mobile-retry { grid-area: 2/1/3/4; }
    .makeup-mobile .makeup-mobile-release-area > section { display: grid; gap: 8px; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-release-tools { padding: 8px; margin-bottom: 8px; border: 0; background: var(--detail-surface); }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-bucket { border: 0; background: var(--detail-surface); border-radius: 9px; padding: 0 10px; margin: 0; }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-bucket summary { padding: 9px 0; min-height: 44px; gap: 7px; color: var(--mobile-accent); font-size: 14px; }
    .makeup-mobile .makeup-mobile-bucket summary strong { flex: 0 1 auto; font-weight: 600; }
    .makeup-mobile .makeup-mobile-bucket-count { padding: 0; background: none; color: var(--mobile-muted); font-weight: 400; }
    .makeup-mobile .makeup-mobile-bucket summary svg { margin-left: auto; width: 16px; height: 16px; transform: rotate(90deg); }
    .makeup-mobile .makeup-mobile-bucket[open] summary svg { transform: rotate(-90deg); }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-release-item {
      display: grid; grid-template-columns: minmax(0,1fr) auto; align-items: center;
      border: 0; border-top: 1px solid var(--detail-divider); background: transparent; border-radius: 0; margin: 0; padding: 8px 0;
    }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-release { position: relative; display: block; min-width: 0; padding: 0 18px 0 0; }
    .makeup-mobile .makeup-mobile-release-title { font-size: 13px; font-weight: 600; }
    .makeup-mobile .makeup-mobile-release small { font-size: 11px; line-height: 1.45; color: var(--mobile-muted); opacity: 1; }
    .makeup-mobile .makeup-mobile-release-tags { margin: 3px 0; gap: 3px; }
    .makeup-mobile .makeup-mobile-release-tags > span { padding: 1px 4px; border: 0; background: var(--mobile-bg); }
    .makeup-mobile .makeup-mobile-release-arrow { position: absolute; top: 50%; right: 0; transform: translateY(-50%); width: 14px; height: 14px; color: var(--mobile-muted); }
    .makeup-mobile .makeup-mobile-detail .makeup-mobile-bookmark { min-width: 36px; min-height: 44px; width: 36px; padding: 0; border: 0; background: transparent; color: var(--mobile-muted); }
    .makeup-mobile .makeup-mobile-detail-nav { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); margin-top: auto; padding: 4px 0 max(5px,env(safe-area-inset-bottom)); border-color: var(--detail-divider); }
    .makeup-mobile .makeup-mobile-detail-nav > a { min-height: 44px; font-size: 11px; gap: 2px; }
    .makeup-mobile .makeup-mobile-detail-nav > a svg { width: 18px; height: 18px; color: var(--mobile-accent); }
    .makeup-mobile .makeup-mobile-detail [hidden] { display: none!important; }

    .makeup-mobile .makeup-mobile-release-tools .makeup-blocklist-panel { max-width: calc(100vw - 48px); }
    @media (prefers-reduced-motion: reduce) {
      .makeup-mobile :is(.makeup-mobile-toolbar, .makeup-mobile-card, .makeup-mobile-detail) { animation: none !important; transition: none !important; }
    }
    `;
    setupMobileBrowser();
  }
  document.head.append(style);
  if (theme === 'xmas' && document.body.classList.contains('makeup-request-details')) {
    document.querySelectorAll('.keres_nev[title]').forEach(showFullTitle);
  }
  if (theme === 'xmas' && location.pathname === '/requests.php') {
    document.querySelectorAll('.box_nev_keres a[title]').forEach(showFullTitle);
  }
  if (location.pathname === '/profile.php') {
    document.querySelectorAll('#profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) a[href*="action=details"][title]')
      .forEach(showFullTitle);
  }
  if (document.body.dataset.makeupUtilityPage === 'bookmarks') {
    document.querySelectorAll('.bookmark_1 a[href*="action=details"][title]').forEach(showFullTitle);
  }
  if (document.body.dataset.makeupUtilityPage === 'hitnrun') {
    const rows = [...document.querySelectorAll('#main_tartalom :is(.hnr_all, .hnr_all2, .hnr_hl)')]
      .filter(row => row.children.length === 8 && row.firstElementChild.matches('.hnr_tname') &&
        row.lastElementChild.matches('.hnr_tratio'));
    if (rows.length) {
      const firstRow = rows[0];
      const nativeStyle = getComputedStyle(firstRow);
      const inset = parseFloat(nativeStyle.paddingLeft) + parseFloat(nativeStyle.borderLeftWidth);
      const widths = [...firstRow.children].map(cell => cell.getBoundingClientRect().width);
      const heading = [...document.querySelectorAll('#main_tartalom .box_alcimek_all:has(.hnr_name):has(.hnr_ratio)')]
        .find(row => row.children.length === 8);

      for (const row of heading ? [...rows, heading] : rows) {
        row.dataset.makeupHnrColumns = row === heading ? 'heading' : 'entry';
        row.style.setProperty('--makeup-hnr-row-inset', inset + 'px');
        for (let parent = row.parentElement; parent && parent.id !== 'main_tartalom'; parent = parent.parentElement) {
          parent.dataset.makeupHnrContainer = '';
        }
        [...row.children].forEach((cell, index) => {
          cell.style.setProperty('--makeup-hnr-column', widths[index] + 'px');
        });
      }
      for (const row of rows) {
        row.querySelectorAll('.hnr_tname a[href*="action=details"][title]').forEach(showFullTitle);
      }
    }
  }
  if (isDefaultTheme && location.pathname === '/profile.php') {
    document.querySelectorAll('.hnr_name a[href*="action=details"][title]').forEach(showFullTitle);
  }
  if (!isTorrents || (!isDetails && !$originalRows.length)) return;

  function showFullTitle(link) {
    if (!link.title) return;
    const label = link.querySelector('nobr') || link;
    if (link.title !== label.textContent.trim()) label.textContent = link.title;
  }

  if (isDetails) {
    const otherVersions = document.getElementById('otherlist');
    if (otherVersions) {
      const showOtherTitles = () => otherVersions.querySelectorAll('.box_txt_ownfree ' + detailLink).forEach(showFullTitle);
      showOtherTitles();
      new MutationObserver(showOtherTitles).observe(otherVersions, { childList: true, subtree: true });
    }
    alignDetailPanels(otherVersions);
    return;
  }

  function collapseThankYouList() {
    const thanks = document.getElementById('ncoreKoszonetAjax');
    const panel = thanks?.closest('.torrent_leiras');
    if (!panel) return;

    for (const node of panel.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent = node.textContent.replace(/Akik (?:eddig )?megköszönték:\s*/i, '');
      }
    }
    while (panel.firstElementChild?.matches('br')) panel.firstElementChild.remove();

    const updateList = () => {
      const profiles = thanks.querySelectorAll('a[href*="profile.php?id="]').length;
      if (!profiles) return;

      const existing = thanks.querySelector(':scope > .makeup-thanks-list');
      const list = existing || document.createElement('details');
      const label = existing?.firstElementChild || document.createElement('summary');
      const names = existing?.lastElementChild || document.createElement('div');
      list.className = 'makeup-thanks-list';
      label.textContent = `Megköszönték (${profiles})`;

      const button = thanks.querySelector('.g_koszi')?.closest('a');
      const buttonRow = button?.closest('p') || button;
      for (const node of [...thanks.childNodes]) {
        if (node !== list && node !== buttonRow && !node.contains(buttonRow)) names.append(node);
      }
      if (!existing) {
        list.append(label, names);
        thanks.prepend(list);
      }
    };

    updateList();
    // nCore replaces this container's contents after the native thank-you action.
    const observer = new MutationObserver(() => {
      observer.disconnect();
      updateList();
      observer.observe(thanks, { childList: true });
    });
    observer.observe(thanks, { childList: true });
  }

  function alignDetailPanels(otherVersions) {
    const selector = '.fobox_tartalom, .fobox_tartalom_alone, .commentbox_tartalom';
    const panels = new Map();
    const elements = document.querySelectorAll((isDefaultTheme || isSpooky) ? '#otherlist' : '.hsz_jobb_felso, #otherlist');

    for (const element of elements) {
      let panel = element.closest('#main_tartalom');
      // Use the outer panel even when nCore nests the list inside another content box.
      for (let parent = element.parentElement; parent && parent.id !== 'main_tartalom'; parent = parent.parentElement) {
        if (parent.matches(selector)) panel = parent;
      }
      if (!panel) continue;
      if (!panels.has(panel)) panels.set(panel, []);
      panels.get(panel).push(element);
    }

    function align() {
      const positions = [];
      for (const [panel, children] of panels) {
        const { paddingLeft, paddingRight } = getComputedStyle(panel);
        const leftInset = parseFloat(paddingLeft);
        const left = panel.getBoundingClientRect().left + panel.clientLeft + leftInset;
        const width = panel.clientWidth - leftInset - parseFloat(paddingRight);
        if (width <= 0) continue;
        for (const child of children) positions.push({ child, left, width });
      }
      for (const { child, width } of positions) {
        child.style.setProperty('--makeup-panel-width', width + 'px');
        child.style.removeProperty('--makeup-panel-offset');
      }
      const offsets = positions.map(({ child, left }) => left - child.getBoundingClientRect().left);
      positions.forEach(({ child }, index) => {
        child.style.setProperty('--makeup-panel-offset', offsets[index] + 'px');
      });
    }

    align();
    const observer = new ResizeObserver(align);
    for (const panel of panels.keys()) observer.observe(panel);
    if (otherVersions) observer.observe(otherVersions);
  }

  function torrentId(link) {
    return link?.getAttribute('href')?.match(/[?&]id=(\d+)(?:[&#]|$)/)?.[1];
  }

  function mediaUrl(source, kind) {
    if (!source) return undefined;
    let url;
    try {
      url = new URL(source, location.origin);
    } catch {
      return undefined;
    }
    if (url.protocol !== 'https:' || url.username || url.password || url.port || url.hash) return undefined;
    if (kind === 'cover') {
      return url.hostname === 'nc-img.burst.sh' &&
        /^\/covers\/[A-Za-z0-9_-]+$/.test(url.pathname) &&
        (!url.search || /^\?\d+$/.test(url.search)) ? url.href : undefined;
    }
    if ((url.hostname === 'static.ncore.pro' || url.hostname === 'ncore.pro') &&
        /^\/styles\/[a-z0-9_-]+\/ico\/[a-z0-9_.-]+\.(?:png|gif|jpe?g|webp|svg)$/i.test(url.pathname)) {
      // Theme icons do not need query parameters.
      url.search = '';
      return url.href;
    }
    return undefined;
  }

  function createImage(source, alt, title = '') {
    const image = document.createElement('img');
    image.alt = alt;
    if (title) image.title = title;
    image.referrerPolicy = 'no-referrer';
    if (source) image.src = source;
    return image;
  }

  const releaseLink = 'a[onclick^="torrent("]';
  const torrentRows = $originalRows.get().map((row) => {
    const $row = $(row);
    const link = row.querySelector(releaseLink);
    return {
      row,
      id: torrentId(link),
      detail: $row.nextUntil('.box_torrent', '.torrent_lenyilo, .torrent_lenyilo2').first()[0],
      imdbId: (($row.find('.infolink').attr('href') || '').match(/\/(ev\d{7}\/\d{4}(?:-\d)?|(?:ch|co|ev|nm|tt)\d{7,})/i) || [])[1]?.toLowerCase() || '',
      cover: mediaUrl($row.find('img.infobar_ico').attr('onmouseover')?.match(/'([^']*)'/)?.[1], 'cover'),
      title: link ? link.title || link.textContent.trim() : '',
      uploaded: Date.parse(($row.find('.box_feltoltve2').html() || '').replace(/<br\s*\/?>/i, 'T')),
    };
  });

  const torrentIds = new Set(torrentRows.map((torrent) => torrent.id));
  const hasCovers = !wideList && torrentRows.some(torrent => torrent.imdbId || torrent.cover);
  const $browser = $list.closest('.lista_all').addClass('makeup-browser').toggleClass('makeup-has-covers', hasCovers).toggleClass('makeup-wide-list', wideList);
  const $headings = $browser.children('.box_alcimek_all');
  if (hasCovers) {
    $headings.prepend(`
      <div class="box_alap">
        <table class="alcim"><tbody><tr>
          <td><div class="alcim_bal"></div></td>
          <td>Borító</td>
          <td><div class="alcim_jobb"></div></td>
        </tr></tbody></table>
      </div>
    `);
    $headings.children('.box_alap_utolso').remove();
    $headings.children('.box_alap').last().removeClass('box_alap').addClass('box_alap_utolso');
  }

  const $header = $browser.children('.lista_fej').addClass('makeup-browser-header');
  $header.contents().wrapAll('<span class="makeup-browser-title"></span>');
  const $empty = $('<div class="makeup-empty" hidden>A szűrők az összes itteni találatot elrejtik.</div>');
  const imdbRulePattern = /^((?:ch|co|ev|nm|tt)\d{7,}(?:\/\d{4}(?:-\d)?)?)(?:\s+\((.*)\))?$/i;
  const blocklistKey = 'blocklist';
  let blocklist = blocklistEnabled ? GM_getValue(blocklistKey, '') : '';
  let blockedIds = new Set();
  let blockedKeywords = [];
  let activeBlocklistButton;
  const imdbYearRequests = new Map();
  let imdbYearQueue = Promise.resolve();
  const $blocklistPanel = $(`
    <div class="makeup-blocklist-panel" id="makeup-blocklist-panel" hidden>
      <input class="makeup-blocklist-search" type="search" aria-label="Keresés a tiltólistában" placeholder="Cím, év vagy IMDb-azonosító" hidden>
      <ul></ul>
      <p class="makeup-blocklist-status" role="status"></p>
      <details>
        <summary>Kézi szabályok</summary>
        <div class="makeup-release-filter-body"><div>
          <form>
            <label for="makeup-blocklist-rules">Kulcsszó vagy IMDb-azonosító, soronként egy</label>
            <textarea id="makeup-blocklist-rules" rows="4"></textarea>
            <button type="submit" class="makeup-button">Mentés</button>
          </form>
        </div></div>
      </details>
    </div>
  `);
  const $blocklistFallback = $('<div class="makeup-blocklist-fallback" hidden>');
  if (blocklistEnabled) {
    $blocklistPanel.find('input[type="search"]').on('input', filterBlocklist);
    addBlocklistTrigger($blocklistFallback, 'Tiltólista ▾');
    $blocklistPanel.find('form').on('submit', event => {
      event.preventDefault();
      saveBlocklist($blocklistPanel.find('textarea').val());
    });
    $(document).on('click', event => {
      // A restore click can replace the clicked row before it bubbles to the document.
      if (activeBlocklistButton && !event.originalEvent?.composedPath().includes(activeBlocklistButton.parentElement)
          && !activeBlocklistButton.parentElement.contains(event.target)) closeBlocklist();
    }).on('keydown', event => {
      if (event.key === 'Escape' && activeBlocklistButton) {
        const button = activeBlocklistButton;
        closeBlocklist();
        button.focus();
      }
    });
    readBlocklist();
  }
  const collapsedReleaseLimit = 5;
  const groups = [];
  const failedCovers = new Set();
  let coverRefreshFrame;

  // Preserve the existing group order, including for entries without an IMDb ID.
  const byImdb = new Map();
  for (const torrent of torrentRows) {
    if (!byImdb.has(torrent.imdbId)) byImdb.set(torrent.imdbId, []);
    byImdb.get(torrent.imdbId).push(torrent);
  }

  const orderedGroups = wideList ? torrentRows.map(torrent => [torrent]) : [...byImdb.values()];
  const sortBy = params.get('miszerint');
  if (hasCovers && (!sortBy || sortBy === 'fid') && params.get('hogyan') !== 'ASC') {
    orderedGroups.sort((a, b) => Math.min(...b.map((t) => t.uploaded)) - Math.min(...a.map((t) => t.uploaded)));
  }

  $list.children().detach();
  for (const torrents of orderedGroups) {
    if (torrents[0].imdbId) {
      addGroup(torrents);
    } else {
      for (const torrent of torrents) addGroup([torrent]);
    }
  }
  $list.append($empty);
  if (blocklistEnabled) {
    if (wideList) $list.before($blocklistFallback);
    else $list.append($blocklistFallback);
  }
  refreshTorrentList();
  // Restore an open catalog detail after reloading the same history entry.
  if (mobileBrowser && document.body.classList.contains('makeup-mobile')) {
    const id = history.state?.makeupMobileDetails;
    if (typeof id === 'string') {
      requestAnimationFrame(() => groups.find(group =>
        group.mobileCard?.sourceId === id && !group.element.hidden)?.mobileCard?.button.click());
    }
  }

  function normalizeTitle(title) {
    return title.normalize('NFD').toLowerCase().replace(/\p{M}+/gu, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  function readBlocklist() {
    blockedIds = new Set();
    blockedKeywords = [];
    for (const line of blocklist.split(/\r?\n/)) {
      const match = line.trim().match(imdbRulePattern);
      if (match) blockedIds.add(match[1].toLowerCase());
      else {
        const keyword = normalizeTitle(line);
        if (keyword) blockedKeywords.push(keyword);
      }
    }
  }

  function saveBlocklist(value) {
    blocklist = value.trim();
    GM_setValue(blocklistKey, blocklist);
    readBlocklist();
    if (activeBlocklistButton) {
      keepFilterPosition(activeBlocklistButton, () => {
        refreshTorrentList();
        if (activeBlocklistButton) renderBlocklist();
      });
    } else {
      refreshTorrentList();
    }
  }

  function renderBlocklist() {
    const $titles = $blocklistPanel.children('ul');
    const scrollTop = $titles.scrollTop();
    $titles.empty();
    for (const line of blocklist.split(/\r?\n/)) {
      const rule = line.trim();
      const match = rule.match(imdbRulePattern);
      if (!match) continue;
      const [, id, savedTitle] = match;
      const savedYear = savedTitle?.match(/^(.*?)(?:,\s*((?:19|20)\d{2})|\s+\(((?:19|20)\d{2})\))$/);
      const group = groups.find(entry => entry.imdbId?.toLowerCase() === id.toLowerCase());
      const title = savedYear?.[1] || savedTitle || group?.blocklistTitle;
      const year = savedYear?.[2] || savedYear?.[3] || group?.blocklistYear;
      const label = title || 'Ismeretlen cím';
      const $label = $('<span>').text(year ? label + ' (' + year + ')' : label);
      const $item = $('<li>').attr('data-imdb-id', id).append($label).appendTo($titles);
      if (!year) lookupBlocklistYear(id).then(imdbYear => {
        if (imdbYear && $label[0].isConnected) {
          $label.text(label + ' (' + imdbYear + ')');
          filterBlocklist();
        }
      });
      $('<button type="button" class="makeup-button">Visszaállítás</button>').appendTo($item).on('click', () => {
        const oldButtons = $titles.find('li:not([hidden]) > button').get();
        const index = oldButtons.indexOf($item.children('button')[0]);
        saveBlocklist(blocklist.split(/\r?\n/).filter(entry => entry.trim() !== rule).join('\n'));
        if (activeBlocklistButton && !$titles.children().length) {
          const trigger = activeBlocklistButton;
          closeBlocklist();
          const focusTarget = trigger.closest('[hidden]')
            ? $list.find('[aria-controls="makeup-blocklist-panel"]:visible')[0]
            : trigger;
          focusTarget?.focus({ preventScroll: true });
          return;
        }
        if (activeBlocklistButton) {
          const buttons = $titles.find('li:not([hidden]) > button').get();
          const search = $blocklistPanel.find('input[type="search"]:not([hidden])')[0];
          (buttons[Math.min(index, buttons.length - 1)] || search || activeBlocklistButton).focus({ preventScroll: true });
        }
      });
    }
    filterBlocklist();
    $titles.scrollTop(scrollTop);
    $blocklistPanel.find('textarea').val(blocklist);
  }

  function lookupBlocklistYear(id) {
    id = id.toLowerCase();
    if (!/^tt\d{7,}$/.test(id) || typeof GM_xmlhttpRequest !== 'function') return Promise.resolve();
    const cacheKey = 'blocklistImdbYear:' + id;
    const cached = GM_getValue(cacheKey, null);
    if (Number.isInteger(cached)) return Promise.resolve(cached);
    if (!imdbYearRequests.has(id)) {
      const request = imdbYearQueue.then(() => new Promise(resolve => {
        GM_xmlhttpRequest({
          method: 'GET',
          url: 'https://v3.sg.media-imdb.com/suggestion/t/' + id + '.json',
          anonymous: true,
          timeout: 5000,
          responseType: 'json',
          onload(response) {
            const matches = response.response?.d;
            const year = response.status === 200 && Array.isArray(matches)
              ? matches.find(entry => entry.id === id)?.y
              : undefined;
            if (Number.isInteger(year) && year >= 1800 && year <= 2100) {
              GM_setValue(cacheKey, year);
              resolve(year);
            } else {
              resolve();
            }
          },
          onerror: () => resolve(),
          ontimeout: () => resolve(),
          onabort: () => resolve(),
        });
      })).catch(() => undefined);
      imdbYearRequests.set(id, request);
      imdbYearQueue = request;
    }
    return imdbYearRequests.get(id);
  }

  function filterBlocklist() {
    const $search = $blocklistPanel.find('input[type="search"]');
    const query = normalizeTitle($search.val());
    const $items = $blocklistPanel.find('li');
    $search.prop('hidden', $items.length < 8 && !$search.val());
    let matches = 0;
    $items.each(function () {
      const match = normalizeTitle(this.firstElementChild.textContent + ' ' + this.dataset.imdbId).includes(query);
      this.hidden = !match;
      if (match) matches++;
    });
    const emptyMessage = blocklist.trim() ? 'Még nincs elrejtett cím.' : 'Üres a tiltólista.';
    $blocklistPanel.children('.makeup-blocklist-status')
      .text($items.length ? 'Nincs találat a tiltólistában.' : emptyMessage)
      .prop('hidden', matches > 0);
  }

  function closeBlocklist() {
    activeBlocklistButton?.setAttribute('aria-expanded', 'false');
    activeBlocklistButton = undefined;
    $blocklistPanel.prop('hidden', true).detach();
    $blocklistPanel.find('input[type="search"]').val('');
    $blocklistPanel.children('ul').scrollTop(0);
    updateBlocklistFallback();
  }

  function addBlocklistTrigger($parent, label) {
    $('<button type="button" class="makeup-button" aria-label="Tiltólista" aria-expanded="false" aria-controls="makeup-blocklist-panel">')
      .text(label).appendTo($parent).on('click', function () {
        const wasOpen = activeBlocklistButton === this;
        closeBlocklist();
        if (wasOpen) return;
        activeBlocklistButton = this;
        this.setAttribute('aria-expanded', 'true');
        renderBlocklist();
        if (!$blocklistPanel.find('li').length) {
          $blocklistPanel.children('details').prop('open', true);
        }
        $blocklistPanel.appendTo($parent).prop('hidden', false);
      });
  }

  function updateBlocklistFallback() {
    const anchoredHere = activeBlocklistButton?.parentElement === $blocklistFallback[0];
    const hasVisibleTrigger = groups.some(group => group.hasBlocklistTrigger && !group.element.hidden);
    $blocklistFallback.prop('hidden', !document.body.classList.contains('makeup-mobile') && !wideList && !anchoredHere && (hasVisibleTrigger || !blocklist));
  }

  function usableCover(cover) {
    return cover && !failedCovers.has(cover);
  }

  function refreshTorrentList() {
    let visibleRows = 0;
    let showGroup = false;
    for (const group of groups) {
      const groupCover = group.entries.find((entry) => usableCover(entry.cover))?.cover;
      const hideWithoutCover = hideCoverless && !groupCover;
      const blocked = blockedIds.has(group.imdbId?.toLowerCase());
      const allowedEntries = new Set(hideWithoutCover || blocked ? [] : group.entries.filter(entry =>
        !blockedKeywords.some(keyword => entry.normalizedTitle.includes(keyword))
      ));
      let activeFilters = [];
      if (group.releaseFilters) {
        const previous = group.filterableEntries;
        group.filterableEntries = allowedEntries;
        if (previous?.size !== allowedEntries.size ||
            [...allowedEntries].some(entry => !previous.has(entry))) {
          refreshReleaseFilters(group);
        }
        activeFilters = selectedReleaseFilters(group);
      }
      const filtering = activeFilters.length > 0;
      group.element.classList.toggle('makeup-filtering', filtering);
      const showOtherVersions = filtering || group.showOtherVersions;
      if (group.versionsButton) {
        group.versionsButton.hidden = filtering;
        const expanded = Boolean(showOtherVersions);
        const label = expanded ? 'További kiadások elrejtése' : 'További kiadások';
        if (group.versionsButton.textContent !== label) group.versionsButton.textContent = label;
        group.versionsButton.setAttribute('aria-expanded', String(expanded));
      }
      let eligible = 0;
      let matched = 0;
      let firstCover;
      for (const entry of group.entries) {
        const eligibleEntry = allowedEntries.has(entry) && (showOtherVersions ||
          (!entry.additionalVersion && (!group.versionsButton || eligible < collapsedReleaseLimit)));
        if (eligibleEntry) eligible++;
        entry.element.hidden = !eligibleEntry || !matchesReleaseFilters(entry, activeFilters);
        if (entry.element.hidden) continue;
        matched++;
        const even = visibleRows++ % 2 === 0;
        entry.rowClasses?.toggle('box_nagy', even);
        entry.rowClasses?.toggle('box_nagy2', !even);
        entry.detailClasses?.toggle('torrent_lenyilo2', even);
        entry.detailClasses?.toggle('torrent_lenyilo', !even);
        if (usableCover(entry.cover)) firstCover ||= entry.cover;
      }
      if (group.mobileCard) {
        const { image, fallback, count, resolutions } = group.mobileCard;
        const poster = firstCover || groupCover;
        if (poster && image.getAttribute('src') !== poster) image.src = poster;
        if (!poster) image.removeAttribute('src');
        image.hidden = !poster;
        fallback.hidden = Boolean(poster);
        // Mobile details must not inherit the desktop collapsed release limit.
        group.mobileEntries = group.entries.filter(entry => entry.id && allowedEntries.has(entry) &&
          matchesReleaseFilters(entry, activeFilters));
        group.mobileTotal = group.entries.filter(entry => entry.id && allowedEntries.has(entry)).length;
        count.textContent = (group.canLoadVersions && !group.versionsLoaded ? '≥ ' : '') +
          group.mobileEntries.length + ' kiadás';
        const availableResolutions = [...new Set(group.mobileEntries.flatMap(entry => entry.tags.resolution))];
        resolutions.textContent = availableResolutions.join(' · ');
        resolutions.hidden = !availableResolutions.length;
        if (group.mobileDetail) updateMobileReleases(group);
      }
      group.element.hidden = !matched && !(group.releaseFilters && eligible);
      showGroup ||= !group.element.hidden;
      if (group.releaseCount) {
        const label = `${matched} / ${eligible} kiadás`;
        if (group.releaseCount.textContent !== label) group.releaseCount.textContent = label;
      }
      if (group.cover) {
        firstCover ||= groupCover;
        if (firstCover && group.cover.getAttribute('src') !== firstCover) group.cover.src = firstCover;
        if (!firstCover) group.cover.removeAttribute('src');
        group.cover.hidden = !firstCover;
      }
    }
    if (blocklistEnabled) {
      updateBlocklistFallback();
      if (activeBlocklistButton?.closest('[hidden]')) closeBlocklist();
    }
    $empty.prop('hidden', showGroup);
  }

  function mobileIcon(name) {
    const paths = {
      menu: 'M4 6h16M4 12h16M4 18h16',
      search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
      filter: 'M4 7h16M7 12h10M10 17h4M8 5v4M16 10v4M12 15v4',
      sort: 'M5 5h14M5 10h10M5 15h6M19 11v9m-3-3 3 3 3-3',
      home: 'm3 10 9-7 9 7v10h-6v-6H9v6H3z',
      grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
      bookmark: 'M6 4h12v17l-6-4-6 4z',
      close: 'm6 6 12 12M18 6 6 18',
      back: 'm12 5-7 7 7 7M5 12h15',
      settings: 'M4 7h16M4 17h16M8 4v6M16 14v6',
      info: 'M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
      refresh: 'M20 7v5h-5M20 12a8 8 0 1 0-2 6',
      list: 'M5 6h14M5 12h14M5 18h14',
      trending: 'M3 17l6-6 4 4 7-8M14 7h6v6',
      chevron: 'm9 5 7 7-7 7',
    };
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    for (const [key, value] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.7','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'})) svg.setAttribute(key, value);
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', paths[name] || paths.info);
    svg.append(path);
    return svg;
  }
  function mobileButton(label, icon, showLabel = false) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'makeup-mobile-action';
    button.setAttribute('aria-label', label);
    button.title = label;
    button.append(mobileIcon(icon));
    if (showLabel) button.append(document.createTextNode(label));
    return button;
  }
  function mobileSheet(label) {
    const dialog = document.createElement('dialog');
    dialog.className = 'makeup-mobile-sheet';
    dialog.setAttribute('aria-label', label);
    const header = document.createElement('header');
    const title = document.createElement('h2');
    title.textContent = label;
    const close = mobileButton('Bezárás', 'close');
    close.addEventListener('click', () => dialog.close());
    header.append(title, close);
    dialog.append(header);
    document.body.append(dialog);
    return dialog;
  }
  function mobileRating(rating) {
    const score = document.createElement('span');
    score.className = 'makeup-mobile-score';
    const logo = document.createElement('span');
    logo.className = 'makeup-mobile-imdb';
    logo.textContent = 'IMDb';
    score.append(logo, document.createTextNode(rating));
    return score;
  }

  function setupMobileBrowser() {
    const toolbar = document.createElement('nav');
    toolbar.className = 'makeup-mobile-toolbar';
    toolbar.setAttribute('aria-label', 'Torrentböngésző');
    const browse = document.createElement('a');
    browse.href = '/torrents.php';
    const logo = document.createElement('span');
    logo.className = 'makeup-mobile-brand-mark';
    logo.textContent = 'nM+';
    const brand = document.createElement('span');
    brand.textContent = 'nCore Makeup Extra';
    browse.className = 'makeup-mobile-brand';
    browse.append(logo, brand);
    toolbar.append(browse);
    const navigation = mobileSheet('Navigáció');
    navigation.classList.add('makeup-mobile-nav');
    const navigationLinks = document.createElement('div');
    navigationLinks.className = 'makeup-mobile-links';
    const nativeLinks = new Map();
    for (const original of document.querySelectorAll('#menu_all a[href], #infosav a[href]')) {
      const url = new URL(original.href, location.href);
      if (url.origin !== location.origin || url.pathname === '/exit.php') continue;
      const label = original.textContent.trim() || original.title || original.querySelector('img')?.title;
      if (!label || /^\d+$/.test(label)) continue;
      nativeLinks.set(url.href, label);
    }
    for (const [href, label] of nativeLinks.size ? nativeLinks : new Map([['/', 'Főoldal'], ['/bookmarks.php', 'Könyvjelzők']])) {
      const link = document.createElement('a');
      link.textContent = label;
      link.href = href;
      navigationLinks.append(link);
    }
    navigation.append(navigationLinks);
    const navToggle = mobileButton('Menü', 'menu');
    navToggle.addEventListener('click', () => { if (!navigation.open) navigation.showModal(); });
    toolbar.append(navToggle);
    const bottomNav = document.createElement('nav');
    bottomNav.className = 'makeup-mobile-bottom';
    bottomNav.setAttribute('aria-label', 'Gyors navigáció');
    for (const [label, symbol, href] of [['Főoldal', 'home', '/'], ['Böngészés', 'grid', '/torrents.php'], ['Könyvjelzők', 'bookmark', '/bookmarks.php']]) {
      const link = document.createElement('a');
      link.href = href;
      link.append(mobileIcon(symbol), document.createTextNode(label));
      if (symbol === 'grid') link.setAttribute('aria-current', 'page');
      bottomNav.append(link);
    }
    const bottomMenu = mobileButton('Menü', 'menu', true);
    bottomMenu.addEventListener('click', () => navToggle.click());
    bottomNav.append(bottomMenu);
    document.body.append(bottomNav);
    const search = document.getElementById('panel_stuff');
    const searchPanel = document.getElementById('kategoriak');
    const nativeQuery = searchPanel?.querySelector('#mire');
    const nativeSubmit = nativeQuery?.form?.querySelector('[type="image"], [type="submit"]');
    if (search && nativeQuery && nativeSubmit) {
      const quickSearch = document.createElement('form');
      quickSearch.className = 'makeup-mobile-search';
      quickSearch.setAttribute('role', 'search');
      const query = document.createElement('input');
      query.type = 'search';
      query.placeholder = 'Film, sorozat keresése…';
      query.setAttribute('aria-label', query.placeholder);
      query.value = nativeQuery.value;
      query.addEventListener('input', () => { nativeQuery.value = query.value; });
      nativeQuery.addEventListener('input', () => { query.value = nativeQuery.value; });
      const submit = mobileButton('Keresés', 'search');
      submit.type = 'submit';
      quickSearch.addEventListener('submit', event => {
        event.preventDefault();
        nativeQuery.value = query.value;
        // Submit the native POST form and preserve its validation and search scope.
        if (typeof nativeQuery.form.requestSubmit === 'function') nativeQuery.form.requestSubmit(nativeSubmit);
        else nativeSubmit.click();
      });
      const filters = mobileButton('Szűrők', 'filter');
      filters.setAttribute('aria-controls', 'kategoriak');
      filters.setAttribute('aria-expanded', 'false');
      const nativeSearchBox = document.getElementById('torrents1');
      const backdrop = document.createElement('button');
      backdrop.type = 'button';
      backdrop.className = 'makeup-mobile-filter-backdrop';
      backdrop.setAttribute('aria-label', 'Szűrők bezárása');
      backdrop.hidden = true;
      document.body.append(backdrop);
      const filterHeader = document.createElement('div');
      filterHeader.className = 'makeup-mobile-filter-header';
      const filterTitle = document.createElement('h2');
      filterTitle.textContent = 'Keresés és szűrők';
      const filterClose = mobileButton('Bezárás', 'close');
      filterHeader.append(filterTitle, filterClose);
      nativeSearchBox?.prepend(filterHeader);
      const nativeForm = nativeQuery.form;
      const applyFilters = mobileButton('Találatok megjelenítése', 'search', true);
      applyFilters.classList.add('makeup-mobile-apply-filters');
      applyFilters.addEventListener('click', () => {
        if (typeof nativeForm.requestSubmit === 'function') nativeForm.requestSubmit(nativeSubmit);
        else nativeSubmit.click();
      });
      nativeForm.append(applyFilters);
      const categoryScope = nativeForm.querySelector('#listazasi_tipus');
      nativeForm.addEventListener('change', event => {
        if (event.target.name === 'kivalasztott_tipus[]' && categoryScope) {
          categoryScope.value = 'kivalasztottak_kozott';
        }
      });
      function setFilters(open) {
        if (open) {
          searchPanel.style.display = 'block';
          search.className = 'panel_open';
          nativeQuery.value = query.value;
        }
        searchPanel.classList.toggle('makeup-mobile-search-expanded', open);
        document.body.classList.toggle('makeup-mobile-filters-open', open);
        filters.setAttribute('aria-expanded', String(open));
        backdrop.hidden = !open;
      }
      filters.addEventListener('click', () => setFilters(filters.getAttribute('aria-expanded') !== 'true'));
      filterClose.addEventListener('click', () => setFilters(false));
      backdrop.addEventListener('click', () => setFilters(false));
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && document.body.classList.contains('makeup-mobile-filters-open')) setFilters(false);
      });
      matchMedia('(max-width: 1023px)').addEventListener('change', event => { if (!event.matches) setFilters(false); });
      quickSearch.append(query, submit, filters);
      toolbar.append(quickSearch);
    }
    const menuAnchor = document.createComment('Makeup menu position');
    headerControl.before(menuAnchor);
    const content = document.getElementById('main_tartalom') || document.body;
    content.prepend(toolbar);
    toolbar.hidden = true;
    const sorting = mobileSheet('Rendezés');
    sorting.classList.add('makeup-mobile-sort');
    const sortLinks = document.createElement('div');
    sortLinks.className = 'makeup-mobile-links';
    for (const heading of $list.closest('.lista_all')[0]?.querySelectorAll('.box_alcimek_all a[href*="miszerint="]') || []) {
      const url = new URL(heading.href, location.href);
      if (url.origin !== location.origin || url.pathname !== '/torrents.php') continue;
      const link = document.createElement('a');
      link.href = url.href;
      link.textContent = ({D: 'Letöltések', S: 'Seed', L: 'Leech'})[heading.textContent.trim()] || heading.textContent.trim();
      sortLinks.append(link);
    }
    sorting.append(sortLinks);
    const sortToggle = mobileButton('Rendezés', 'sort');
    sortToggle.hidden = !sortLinks.childElementCount;
    sortToggle.addEventListener('click', () => { if (!sorting.open) sorting.showModal(); });

    const picker = document.createElement('div');
    picker.className = 'makeup-mobile-mode';
    picker.setAttribute('role', 'group');
    picker.setAttribute('aria-label', 'Mobilnézet');
    toolbar.append(picker);
    picker.append(sortToggle);
    const modeKey = 'mobileBrowserView';
    for (const [mode, label] of [['grid', 'Poszterrács'], ['compact', 'Kompakt lista']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'makeup-button';
      const symbol = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      symbol.setAttribute('viewBox', '0 0 24 24');
      symbol.setAttribute('aria-hidden', 'true');
      symbol.setAttribute('fill', 'none');
      symbol.setAttribute('stroke', 'currentColor');
      symbol.setAttribute('stroke-width', '1.6');
      const path = document.createElementNS(symbol.namespaceURI, 'path');
      path.setAttribute('d', mode === 'grid' ? 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z' : 'M3 4h4v4H3z M3 10h4v4H3z M3 16h4v4H3z M10 6h11 M10 12h11 M10 18h11');
      symbol.append(path);
      button.append(symbol, ' ', label);
      button.dataset.mode = mode;
      button.addEventListener('click', () => {
        GM_setValue(modeKey, mode);
        selectMode(mode);
      });
      picker.insertBefore(button, sortToggle);
    }
    function selectMode(mode) {
      document.body.dataset.makeupMobileMode = mode;
      for (const button of picker.querySelectorAll('[data-mode]')) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    }
    selectMode(GM_getValue(modeKey, 'grid') === 'compact' ? 'compact' : 'grid');
    const preferences = document.createElement('section');
    preferences.className = 'makeup-mobile-preferences';
    const preferencesTitle = document.createElement('h2');
    preferencesTitle.textContent = 'Mobilos beállítások';
    preferences.append(preferencesTitle);
    const posterKey = 'mobilePosterSize';
    const posterLabel = document.createElement('label');
    posterLabel.textContent = 'Borítóméret';
    const posterSize = document.createElement('select');
    for (const [value, label] of [['small', 'Kicsi'], ['medium', 'Közepes'], ['large', 'Nagy']]) {
      posterSize.append(new Option(label, value));
    }
    const savedPosterSize = GM_getValue(posterKey, 'medium');
    posterSize.value = ['small', 'medium', 'large'].includes(savedPosterSize) ? savedPosterSize : 'medium';
    document.body.dataset.makeupMobilePoster = posterSize.value;
    posterSize.addEventListener('change', () => {
      GM_setValue(posterKey, posterSize.value);
      document.body.dataset.makeupMobilePoster = posterSize.value;
    });
    posterLabel.append(posterSize);
    preferences.append(posterLabel);
    for (const [key, dataset, label] of [
      ['mobileShowRating', 'makeupMobileRating', 'IMDb-értékelés megjelenítése'],
      ['mobileShowReleaseCount', 'makeupMobileCount', 'Kiadások számának megjelenítése'],
      ['mobileShowResolutions', 'makeupMobileResolutions', 'Felbontások megjelenítése a listában'],
      ['mobileStickyHeader', 'makeupMobileSticky', 'Rögzített mobil fejléc'],
    ]) {
      const field = document.createElement('label');
      const control = document.createElement('input');
      control.type = 'checkbox';
      control.checked = GM_getValue(key, true) !== false;
      const apply = () => { document.body.dataset[dataset] = control.checked ? 'on' : 'off'; };
      apply();
      control.addEventListener('change', () => {
        GM_setValue(key, control.checked);
        apply();
      });
      field.append(control, label);
      preferences.append(field);
    }
    const mobileControls = headerControl.querySelector('.makeup-view-controls');
    const footer = mobileControls?.querySelector('.makeup-other-section');
    if (footer) footer.before(preferences);
    else mobileControls?.append(preferences);
    const narrow = matchMedia('(max-width: 1023px)');
    function updateLayout() {
      if (!narrow.matches) document.querySelector('.makeup-mobile-detail[open]')?.close();
      document.body.classList.toggle('makeup-mobile', narrow.matches);
      if (narrow.matches) {
        document.body.dataset.makeupOptionsTheme = theme;
        const nativeText = getComputedStyle(headerControl.querySelector('.makeup-options-panel') || headerControl).color;
        document.body.style.setProperty('--makeup-mobile-native-text', nativeText);
      } else {
        delete document.body.dataset.makeupOptionsTheme;
        document.body.style.removeProperty('--makeup-mobile-native-text');
      }
      toolbar.hidden = bottomNav.hidden = !narrow.matches;
      if (narrow.matches) {
        toolbar.append(headerControl);
        headerControl.classList.add('makeup-mobile-settings-anchor');
        const trigger = headerControl.querySelector('.makeup-toggle');
        if (trigger && !trigger.querySelector('.makeup-mobile-trigger-icon')) {
          const icon = mobileIcon('settings');
          icon.classList.add('makeup-mobile-trigger-icon');
          const label = document.createElement('span');
          label.className = 'makeup-mobile-trigger-label';
          label.append(...trigger.childNodes);
          trigger.append(icon, label);
          trigger.setAttribute('aria-label', 'Makeup beállítások');
        }
      } else {
        navigation.close();
        sorting.close();
        headerControl.classList.remove('makeup-mobile-settings-anchor');
        menuAnchor.after(headerControl);
      }
      if ($originalRows.length) requestAnimationFrame(() => {
        if (blocklistEnabled) updateBlocklistFallback();
      });
    }
    // Restore a detail entry when the browser navigates forward within the current page.
    window.addEventListener('popstate', () => {
      if (!narrow.matches || !$originalRows.length || document.querySelector('.makeup-mobile-detail[open]')) return;
      const id = history.state?.makeupMobileDetails;
      if (typeof id !== 'string') return;
      const group = groups.find(item => item.mobileCard?.sourceId === id && !item.element.hidden);
      group?.mobileCard?.button.click();
    });
    narrow.addEventListener('change', updateLayout);
    updateLayout();
  }

  function addMobileCard(group, title, catalogId, metadataText, rating, sourceId, content, entries) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'makeup-mobile-card';
    card.setAttribute('aria-haspopup', 'dialog');
    const poster = document.createElement('span');
    poster.className = 'makeup-mobile-poster';
    poster.setAttribute('aria-hidden', 'true');
    const image = createImage(undefined, '');
    image.hidden = true;
    image.loading = 'lazy';
    image.decoding = 'async';
    const fallback = document.createElement('span');
    fallback.textContent = '▧';
    poster.append(image, fallback);
    image.addEventListener('error', () => {
      const failed = image.getAttribute('src');
      if (!failed || failedCovers.has(failed)) return;
      failedCovers.add(failed);
      image.hidden = true;
      fallback.hidden = false;
      refreshTorrentList();
    });
    const name = document.createElement('strong');
    name.textContent = title;
    const count = document.createElement('small');
    count.className = 'makeup-mobile-count';
    const text = document.createElement('span');
    text.append(name);
    if (metadataText) {
      const metadata = document.createElement('small');
      metadata.className = 'makeup-mobile-meta';
      metadata.textContent = metadataText;
      text.append(metadata);
    }
    if (rating) {
      text.append(mobileRating(rating));
    }
    const resolutions = document.createElement('small');
    resolutions.className = 'makeup-mobile-resolutions';
    resolutions.hidden = true;
    text.append(count, resolutions);
    card.append(poster, text);
    group.element.append(card);
    group.mobileCard = { image, fallback, count, resolutions, sourceId, button: card };
    card.addEventListener('click', () => {
      if (document.querySelector('.makeup-mobile-detail[open]')) return;
      const scrollPosition = window.scrollY;
      const dialog = document.createElement('dialog');
      dialog.className = 'makeup-mobile-detail';
      dialog.setAttribute('aria-labelledby', 'makeup-mobile-title');
      const header = document.createElement('header');
      const close = mobileButton('Vissza', 'back');
      close.addEventListener('click', () => dialog.close());
      const heading = document.createElement('h2');
      heading.id = 'makeup-mobile-title';
      heading.textContent = title;
      const topbar = document.createElement('div');
      topbar.className = 'makeup-mobile-detail-bar';
      const brand = document.createElement('span');
      brand.textContent = 'nCore Makeup Extra';

      topbar.append(close, brand);
      // Reuse the actual settings controls inside the modal, preserving their state.
      const settingsHome = document.createComment('Mobile settings position');
      headerControl.before(settingsHome);
      topbar.append(headerControl);
      headerControl.classList.add('makeup-mobile-detail-settings');
      const media = document.createElement('div');
      media.className = 'makeup-mobile-media';
      const posterUrl = image.getAttribute('src');
      if (posterUrl) {
        // Use the original portrait image; a poster is not a backdrop.
        const cover = document.createElement('div');
        cover.className = 'makeup-mobile-cover';
        cover.append(createImage(posterUrl, ''));
        media.append(cover);
      }
      const metadata = document.createElement('div');
      metadata.className = 'makeup-mobile-metadata';
      metadata.append(heading);
      const info = document.createElement('p');
      info.className = 'makeup-mobile-runtime';
      info.textContent = metadataText;
      info.hidden = !metadataText;
      metadata.append(info);
      if (rating || /^tt\d{7,}$/.test(catalogId)) {
        const score = mobileRating(rating || '');
        if (/^tt\d{7,}$/.test(catalogId)) {
          const imdbLink = document.createElement('a');
          imdbLink.className = 'makeup-mobile-rating-link';
          imdbLink.href = 'https://www.imdb.com/title/' + catalogId + '/';
          imdbLink.target = '_blank';
          imdbLink.rel = 'noopener noreferrer';
          imdbLink.setAttribute('aria-label', 'IMDb adatlap');
          imdbLink.append(score);
          metadata.append(imdbLink);
        } else metadata.append(score);
      }
      const filmLinks = document.createElement('div');
      filmLinks.className = 'makeup-mobile-film-links';
      const overview = document.createElement('section');
      overview.className = 'makeup-mobile-overview';
      overview.id = 'makeup-mobile-overview';
      overview.hidden = true;
      if (sourceId) {
        const disclosure = mobileButton('Ismertető', 'info', true);
        disclosure.setAttribute('aria-controls', overview.id);
        disclosure.setAttribute('aria-expanded', 'false');
        disclosure.addEventListener('click', () => {
          overview.hidden = !overview.hidden;
          disclosure.setAttribute('aria-expanded', String(!overview.hidden));
          if (!overview.hidden && !overview.childElementCount) showMobileOverview(overview, sourceId);
        });
        filmLinks.append(disclosure);
      }
      const genres = document.createElement('p');
      genres.className = 'makeup-mobile-genres';
      genres.hidden = true;
      metadata.append(genres);
      if (/^tt\d{7,}$/.test(catalogId)) {
        const imdb = document.createElement('a');
        imdb.href = 'https://www.imdb.com/title/' + catalogId + '/';
        imdb.target = '_blank';
        imdb.rel = 'noopener noreferrer';
        imdb.textContent = 'IMDb';
        filmLinks.append(imdb);
      }
      metadata.append(filmLinks);
      media.append(metadata);
      // No verified landscape image is available in the catalog. A decorative
      // cover-derived wash is used instead of pretending it is a movie still.
      if (posterUrl) {
        const hero = document.createElement('div');
        hero.className = 'makeup-mobile-hero makeup-mobile-hero-fallback';
        const artwork = createImage(posterUrl, '');
        artwork.setAttribute('aria-hidden', 'true');
        hero.append(artwork);
        const nativeBookmark = group.entries.find(entry => entry.id === sourceId)?.element.querySelector('.torrent_konyvjelzo[onclick], .torrent_konyvjelzo2[onclick]');
        if (nativeBookmark) {
          const save = mobileButton('A megnyitott kiadás könyvjelzője', 'bookmark');
          save.classList.add('makeup-mobile-hero-save');
          save.addEventListener('click', () => nativeBookmark.click());
          hero.append(save);
        }
        header.append(hero);
      }
      header.append(media);
      if (sourceId) {
        getMobileOverview(sourceId).then(data => {
          if (!data || !dialog.isConnected) return;
          const field = pattern => data.fields.find(([key]) => pattern.test(key))?.[1];
          const runtime = field(/^(játékidő|hossz)/i);
          const year = field(/^megjelenés éve/i) || metadataText.match(/\b(?:19|20)\d{2}\b/)?.[0];
          if (runtime || year) {
            info.textContent = [year, runtime].filter(Boolean).join(' · ');
            info.hidden = false;
          }
          const genre = field(/^műfaj/i);
          if (genre) {
            genres.textContent = genre;
            genres.hidden = false;
          }
        });
      }
      const releases = document.createElement('section');
      releases.setAttribute('aria-label', 'Kiadások');
      entries.classList.add('makeup-mobile-native-entries');
      const releaseCount = document.createElement('strong');
      releaseCount.setAttribute('aria-live', 'polite');
      const retry = mobileButton('Kiadások újrapróbálása', 'refresh', true);
      retry.classList.add('makeup-mobile-retry');
      retry.hidden = true;
      retry.addEventListener('click', () => group.loadVersions?.());
      group.mobileDetail = { releases, releaseCount, retry };
      const releaseBar = document.createElement('div');
      releaseBar.className = 'makeup-mobile-release-bar';
      const releaseHeading = document.createElement('h3');
      releaseHeading.textContent = 'Elérhető kiadások';
      const tools = document.createElement('details');
      tools.className = 'makeup-mobile-release-tools';
      const toolsLabel = document.createElement('summary');
      toolsLabel.textContent = 'Szűrők és műveletek';
      tools.append(toolsLabel, content);
      const filterToggle = mobileButton('Kiadásszűrők', 'filter');
      filterToggle.setAttribute('aria-expanded', 'false');
      filterToggle.hidden = !content.querySelector('.makeup-group-info, .makeup-release-filters');
      tools.hidden = true;
      filterToggle.addEventListener('click', () => {
        tools.hidden = !tools.hidden;
        tools.open = !tools.hidden;
        filterToggle.setAttribute('aria-expanded', String(!tools.hidden));
        if (tools.open && group.filterPanel) group.filterPanel.open = true;
      });
      toolsLabel.addEventListener('click', event => {
        event.preventDefault();
        filterToggle.click();
      });
      releaseBar.append(releaseHeading, releaseCount, filterToggle, retry);
      const releaseArea = document.createElement('div');
      releaseArea.className = 'makeup-mobile-release-area';
      releaseArea.append(tools, releases);
      const navigation = document.createElement('nav');
      navigation.className = 'makeup-mobile-detail-nav';
      navigation.setAttribute('aria-label', 'Mobil navigáció');
      for (const [label, href, icon] of [['Főoldal', '/', 'home'], ['Böngészés', '/torrents.php', 'search'], ['Ajánló', '/recommended.php', 'trending'], ['Könyvjelzők', '/bookmarks.php', 'bookmark']]) {
        const link = document.createElement('a');
        link.append(mobileIcon(icon), document.createTextNode(label));
        link.href = href;
        if (label === 'Böngészés') link.addEventListener('click', event => {
          event.preventDefault();
          dialog.close();
        });
        navigation.append(link);
      }
      dialog.append(topbar, header, overview, releaseBar, releaseArea, navigation);
      const detailKey = sourceId || null;
      if (detailKey && history.state?.makeupMobileDetails !== detailKey) {
        history.pushState({ ...history.state, makeupMobileDetails: detailKey }, '');
      }
      const onBack = () => {
        if (history.state?.makeupMobileDetails !== detailKey && dialog.open) dialog.close();
      };
      window.addEventListener('popstate', onBack);
      dialog.addEventListener('close', () => {
        window.removeEventListener('popstate', onBack);
        if (detailKey && history.state?.makeupMobileDetails === detailKey) history.back();
        closeBlocklist();
        const settingsTrigger = headerControl.querySelector('.makeup-toggle');
        if (settingsTrigger?.getAttribute('aria-expanded') === 'true') settingsTrigger.click();
        headerControl.classList.remove('makeup-mobile-detail-settings');
        if (settingsHome.isConnected) settingsHome.replaceWith(headerControl);
        group.element.insertBefore(content, card);
        entries.classList.remove('makeup-mobile-native-entries');
        group.mobileDetail = undefined;
        dialog.remove();
        if (card.getClientRects().length) {
          card.focus({ preventScroll: true });
          window.scrollTo(0, scrollPosition);
        }
      }, { once: true });
      document.body.append(dialog);
      updateMobileReleases(group);
      dialog.showModal();
      // Fetch other versions once, on explicit entry into the detail view.
      if (!group.versionsLoaded) group.loadVersions?.();
    });
  }

  const mobileOverviewRequests = new Map();

  function getMobileOverview(id) {
    if (!mobileOverviewRequests.has(id)) {
      const request = fetch('/torrents.php?action=details&id=' + id, { mode: 'same-origin' })
        .then(response => {
          if (!response.ok) throw new Error('Overview request failed');
          return response.text();
        }).then(html => {
          const template = document.createElement('template');
          template.innerHTML = html;
          const root = template.content;
          const fields = [...root.querySelectorAll('.inforbar_txt tr')].map(row =>
            [...row.cells].map(cell => cell.textContent.trim())
          ).filter(([key, value]) => value && /^(eredeti cím|megjelenés éve|játékidő|hossz|műfaj|rendező|szereplők):?$/i.test(key));
          // Do not infer the original title from an arbitrary parenthesized label.
          const trailerLink = [...root.querySelectorAll('a[href]')].find(link => {
            const label = link.textContent.trim() + ' ' + (link.title || '');
            if (!/előzetes|trailer/i.test(label)) return false;
            try {
              const url = new URL(link.getAttribute('href'), location.origin);
              return url.protocol === 'https:' && !url.username && !url.password &&
                ['www.youtube.com', 'youtube.com', 'youtu.be', 'www.imdb.com', 'imdb.com', 'vimeo.com'].includes(url.hostname);
            } catch {
              return false;
            }
          });
          const trailer = trailerLink ? new URL(trailerLink.getAttribute('href'), location.origin).href : '';
          const heading = [...root.querySelectorAll('.torrent_leiras span')].find(el =>
            !el.children.length && /^leírás\s*:/i.test(el.textContent.trim()));
          const description = [];
          for (let node = heading?.parentElement?.nextSibling; node; node = node.nextSibling) {
            if (node.nodeType === Node.ELEMENT_NODE && !node.matches('br, span, b, i, em, strong')) break;
            const text = node.textContent.trim();
            if (text) description.push(text);
          }
          return { fields, trailer, description: description.join(' ').slice(0, 1800) };
        }).catch(() => {
          mobileOverviewRequests.delete(id);
          return null;
        });
      mobileOverviewRequests.set(id, request);
    }
    return mobileOverviewRequests.get(id);
  }

  function showMobileOverview(panel, id) {
    panel.textContent = 'Betöltés…';
    getMobileOverview(id).then(data => {
      if (!panel.isConnected) return;
      panel.replaceChildren();
      if (!data || (!data.fields.length && !data.description && !data.trailer)) {
        panel.textContent = 'Az ismertető jelenleg nem érhető el.';
        return;
      }
      if (data.description) {
        const summary = document.createElement('p');
        summary.textContent = data.description;
        panel.append(summary);
      }
      if (data.fields.length) {
        const list = document.createElement('dl');
        for (const [name, value] of data.fields) {
          const term = document.createElement('dt');
          const definition = document.createElement('dd');
          term.textContent = name;
          definition.textContent = value;
          list.append(term, definition);
        }
        panel.append(list);
      }
      if (data.trailer) {
        const trailer = document.createElement('a');
        trailer.href = data.trailer;
        trailer.target = '_blank';
        trailer.rel = 'noopener noreferrer';
        trailer.textContent = 'Előzetes megtekintése';
        panel.append(trailer);
      }
    });
  }

  function updateMobileReleases(group) {
    const { releases, releaseCount } = group.mobileDetail;
    const byType = new Map(['Teljes lemez', 'REMUX', 'WEB-DL', 'Encode', 'WEBRip', 'HDTV', 'Egyéb'].map(type => [type, []]));
    let count = 0;
    for (const entry of group.mobileEntries) {
      if (!entry.id) continue;
      const edition = entry.tags.edition[0];
      const type = byType.has(edition) ? edition : entry.tags.source.find(source => byType.has(source)) || 'Egyéb';
      byType.get(type).push(entry);
      count++;
    }
    const total = group.mobileTotal ?? count;
    const label = count === total ? count + ' kiadás' : count + ' / ' + total + ' kiadás';
    releaseCount.textContent = group.versionsLoading ? 'Kiadások betöltése… (' + count + ')' :
      group.versionsError ? label + ' · a teljes lista nem elérhető' :
      (group.canLoadVersions && !group.versionsLoaded ? 'Legalább ' : '') + label;
    if (group.mobileDetail.retry) {
      group.mobileDetail.retry.hidden = !group.versionsError;
      group.mobileDetail.retry.disabled = Boolean(group.versionsLoading);
    }
    const signature = JSON.stringify([...byType.values()].map(entries => entries.map(entry => entry.id)));
    if (releases.dataset.signature === signature) return;
    releases.dataset.signature = signature;
    const previousBuckets = releases.querySelectorAll('details');
    const open = new Set([...releases.querySelectorAll('details[open]')].map(bucket => bucket.dataset.type));
    let firstBucket = previousBuckets.length === 0;
    releases.replaceChildren();
    if (!count) {
      const empty = document.createElement('p');
      empty.className = 'makeup-mobile-no-releases';
      empty.textContent = 'A jelenlegi szűrőknek nincs megfelelő kiadás.';
      releases.append(empty);
      return;
    }
    for (const [type, entries] of byType) {
      if (!entries.length) continue;
      const bucket = document.createElement('details');
      bucket.className = 'makeup-mobile-bucket';
      bucket.dataset.type = type;
      bucket.open = open.has(type) || firstBucket;
      firstBucket = false;
      const summary = document.createElement('summary');
      const typeLabel = document.createElement('strong');
      typeLabel.textContent = type;
      const total = document.createElement('span');
      total.className = 'makeup-mobile-bucket-count';
      total.textContent = String(entries.length);
      summary.append(typeLabel, total, mobileIcon('chevron'));
      bucket.append(summary);
      for (const entry of entries) {
        const link = document.createElement('a');
        link.className = 'makeup-mobile-release';
        link.href = '/torrents.php?action=details&id=' + entry.id;
        const { resolution, hdr, team, season, episode, source } = entry.tags;
        const codec = entry.title.match(/\b(?:x26[45]|h[. ]?26[45]|hevc|avc|av1)\b/i)?.[0].toUpperCase();
        const audio = entry.title.match(/\b(?:atmos|truehd|dts[. -]?hd|ddp[. ]?5[. ]?1)\b/i)?.[0].toUpperCase();
        const format = type === 'Teljes lemez' ? (resolution.includes('2160p') ? 'UHD Blu-ray' : 'Blu-ray') :
          type === 'Egyéb' ? source[0] : type;
        const headline = [resolution[0], format, hdr.find(value => value !== 'SDR')].filter(Boolean).join(' ');
        const title = document.createElement('span');
        title.className = 'makeup-mobile-release-title';
        title.textContent = headline || entry.title;
        link.append(title);
        const tags = document.createElement('span');
        tags.className = 'makeup-mobile-release-tags';
        for (const value of [...new Set([codec, audio].filter(Boolean))]) {
          const tag = document.createElement('span');
          tag.textContent = value;
          tags.append(tag);
        }
        const stats = [...team,
          season[0] && season[0] + '. évad',
          episode.length && (episode[0] === 'Teljes évad' ? episode[0] : episode.join(', ') + '. epizód'),
          entry.size, entry.seeders && '↑ ' + entry.seeders, entry.leechers && '↓ ' + entry.leechers,
        ].filter(Boolean).join(' · ');
        if (stats) {
          const label = document.createElement('small');
          label.className = 'makeup-mobile-release-stats';
          label.textContent = stats;
          link.append(label);
        }
        const languages = [...new Set((entry.title.replace(/_/g, '.').match(/\b(?:HUN|ENG|GER|FRE|FRA|ITA|SPA|JPN|KOR)\b/gi) || []).map(value => value.toUpperCase()))];
        const facts = [languages.join('/'), entry.uploadedText, entry.downloads && 'Letöltve: ' + entry.downloads].filter(Boolean).join(' · ');
        if (facts) {
          const info = document.createElement('small');
          info.className = 'makeup-mobile-release-facts';
          info.textContent = facts;
          link.append(info);
        }
        if (tags.childElementCount) link.append(tags);
        if (entry.tags.inferredDisc) {
          const hint = document.createElement('small');
          hint.textContent = 'Valószínűleg teljes lemez';
          link.append(hint);
        }
        if (headline) {
          const name = document.createElement('small');
          name.className = 'makeup-mobile-release-name';
          name.textContent = entry.title;
          link.append(name);
        }
        const item = document.createElement('div');
        item.className = 'makeup-mobile-release-item';
        item.append(link);
        const nativeBookmark = entry.element.querySelector('.torrent_konyvjelzo[onclick], .torrent_konyvjelzo2[onclick]');
        if (nativeBookmark) {
          const bookmark = document.createElement('button');
          bookmark.className = 'makeup-button';
          bookmark.type = 'button';
          const bookmarkIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          bookmarkIcon.setAttribute('viewBox', '0 0 24 24');
          bookmarkIcon.setAttribute('aria-hidden', 'true');
          const path = document.createElementNS(bookmarkIcon.namespaceURI, 'path');
          path.setAttribute('d', 'M6 4h12v16l-6-4-6 4z');
          bookmarkIcon.append(path);
          bookmark.append(bookmarkIcon);
          bookmark.setAttribute('aria-label', 'Könyvjelző');
          bookmark.classList.add('makeup-mobile-bookmark');
          bookmark.addEventListener('click', () => nativeBookmark.click());
          item.append(bookmark);
        }
        const arrow = mobileIcon('chevron');
        arrow.classList.add('makeup-mobile-release-arrow');
        link.append(arrow);
        bucket.append(item);
      }
      releases.append(bucket);
    }
  }

  function addGroup(torrents) {
    const first = torrents[0];
    const $group = $('<div class="makeup-group">').appendTo($list);
    const $cover = $('<div class="makeup-cover">').appendTo($group);
    const $content = $('<div>').appendTo($group);
    const $entries = $('<div>').appendTo($content);
    const group = { imdbId: first.imdbId, element: $group[0], entries: [] };
    groups.push(group);

    if (hasCovers && (first.imdbId || first.cover)) {
      group.cover = createImage(undefined, '');
      group.cover.hidden = true;
      $cover.append(group.cover);
      group.cover.addEventListener('error', () => {
        const failed = group.cover.getAttribute('src');
        if (!failed || failedCovers.has(failed)) return;
        failedCovers.add(failed);
        if (!coverRefreshFrame) {
          coverRefreshFrame = requestAnimationFrame(() => {
            coverRefreshFrame = undefined;
            refreshTorrentList();
          });
        }
      });
    }

    const catalogTitle = blocklistEnabled && first.imdbId && torrents.map(({ row }) => row.querySelector('.siterank span[title]')?.title.trim()).find(Boolean);
    const $rank = first.imdbId && !wideList ? $(first.row).find('.siterank').first().detach() : $();
    for (const torrent of torrents) addEntry(group, $entries, torrent);

    const category = mediaCategory(first.row);
    const isMedia = isMediaCategory(category);
    if (mobileBrowser && isMedia) {
      const releaseName = first.title.match(/^(.+?)[ ._-]+(?:S\d{1,2}(?:E\d{1,3})*|\d{3,4}[pi]|UHD|BluRay|WEB)\b/i)?.[1];
      const title = catalogTitle || $rank.find('span[title]').first().attr('title')
        || (first.imdbId && releaseName?.replace(/[._]+/g, ' ')) || first.title;
      const rawRating = $rank.find('.infolink').text().match(/imdb:\s*(\d+(?:[.,]\d+)?)/i)?.[1];
      const numericRating = Number(rawRating?.replace(',', '.'));
      const rating = numericRating > 0 && numericRating <= 10 ? numericRating.toFixed(1) : '';
      const year = releaseYear(first.title);
      const kind = /ser/i.test(category) ? 'Sorozat' : 'Film';
      const metadata = [kind, year].filter(Boolean).join(' · ');
      addMobileCard(group, title, first.imdbId, metadata, rating, first.id, $content[0], $entries[0]);
    }
    if (wideList && blocklistEnabled && first.imdbId) {
      const $actions = $('<div class="makeup-group-actions makeup-wide-blocklist-actions">').appendTo($content);
      addGroupBlocklistActions(group, first, catalogTitle, $actions);
    }
    if (!first.imdbId || wideList) return;

    $rank.find('span[title]').each(function () { $(this).text(this.title); });
    const $info = $('<div class="makeup-group-info">').append($rank).appendTo($content);
    const source = torrents.find((torrent) => torrent.id);
    group.canLoadVersions = Boolean(source);
    if (releaseFiltersEnabled) group.filterPanel = createReleaseFilters(group, $content[0]);
    const $actions = $('<div class="makeup-group-actions">').appendTo($info);
    if (source) {
      const $feedback = $('<div class="makeup-release-feedback" role="status">').appendTo($content);
      const $button = $('<button type="button" class="makeup-button">További kiadások</button>').appendTo($actions);
      group.versionsButton = $button[0];
      const load = () => loadOtherVersions(group, $entries, source.id, $button, $feedback);
      group.loadVersions = load;
      $button.on('click', () => {
        group.showOtherVersions = $button.attr('aria-expanded') !== 'true';
        keepFilterPosition(group.versionsButton, refreshTorrentList);
        if (group.showOtherVersions && !group.versionsLoaded) load();
      });
      group.filterPanel?.addEventListener('toggle', () => {
        if (group.filterPanel.open && !group.versionsLoaded && !group.versionsLoading) load();
      });
    }

    if (blocklistEnabled) addGroupBlocklistActions(group, first, catalogTitle, $actions);
  }

  function addGroupBlocklistActions(group, first, catalogTitle, $actions) {
    const release = first.title.match(/^(.+?)[ ._-]+(?:((?:19|20)\d{2})[ ._-]+)?(?:S\d{1,2}(?:E\d{1,3})?|\d{3,4}[pi]|UHD|BluRay|WEB(?:[ ._-]?(?:DL|Rip))?|BDRip|DVDRip)\b/i);
    group.blocklistTitle = (catalogTitle || release?.[1].replace(/[._]+/g, ' ') || first.title).trim();
    const $split = $('<div class="makeup-hide-split">').appendTo($actions);
    $('<button type="button" class="makeup-button">Tartalom elrejtése</button>').appendTo($split).on('click', () => {
      const { blocklistTitle: title, blocklistYear: year } = group;
      const label = [title, year && !title.endsWith('(' + year + ')') ? year : ''].filter(Boolean).join(', ');
      saveBlocklist([blocklist, label ? group.imdbId + ' (' + label + ')' : group.imdbId].filter(Boolean).join('\n'));
      const nextTrigger = $browser.find('[aria-controls="makeup-blocklist-panel"]:visible')[0];
      nextTrigger?.focus();
    });
    if (!wideList) {
      group.hasBlocklistTrigger = true;
      addBlocklistTrigger($split, '▾');
    }
  }

  function seriesTags(title) {
    const standard = title.match(/\bS(\d{1,2})((?:[._ -]?E\d{1,3})*)(?:[._ ]*-[._ ]*E?(\d{1,3}))?(?![\p{L}\p{N}])/iu);
    const alternate = standard ? null : title.match(/\b(\d{1,2})x(\d{1,3})(?![\p{L}\p{N}])/iu);
    if (!standard && !alternate) return { season: [], episode: [] };

    const season = String(Number((standard || alternate)[1]));
    const episodes = standard
      ? [...standard[2].matchAll(/E(\d+)/gi)].map(match => Number(match[1]))
      : [Number(alternate[2])];
    if (episodes.length && standard?.[3]) {
      const end = Number(standard[3]);
      for (let next = episodes.at(-1) + 1; next <= end; next++) episodes.push(next);
    }
    return { season: [season], episode: episodes.length ? episodes.map(String) : ['Teljes évad'] };
  }

  function releaseTeam(title) {
    const suffix = title.trim().match(/-([a-z0-9][a-z0-9._]*)$/i)?.[1];
    if (!suffix) return [];
    // A hyphen inside technical tags (such as DoVi-HDR) can mimic the team separator.
    const team = suffix.replace(/^(?:(?:hdr(?:10p(?:lus)?)?|hevc|avc|x26[456]|hun|eng)[._]+)+/i, '');
    return team.length <= 30 ? [team.toUpperCase()] : [];
  }

  function releaseTags(title) {
    const words = normalizeTitle(title);
    const bluRay = /\b(?:blu ?ray|uhd ?bd)\b/.test(words);
    const discSize = /\b(?:uhd ?)?bd ?(?:25|50|66|100)\b/.test(words);
    const discRip = /\b(?:uhd ?)?(?:bd ?rip|br ?rip)\b/.test(words);
    const fullDisc = /\b(?:bdmv|bd ?iso|full disc|complete (?:uhd )?(?:blu ?ray|bd|disc)|full (?:uhd )?(?:blu ?ray|bd))\b/.test(words)
      || ((bluRay || discSize) && /\biso\b/.test(words));
    const remux = /\bremux\b/.test(words);
    const encode = discRip || (bluRay && !discSize && /\b(?:x264|x265|x266|av1)\b/.test(words))
      || ((bluRay || discSize || fullDisc) && /\b(?:re ?encode|encode)\b/.test(words));
    const inferredDisc = discSize && !fullDisc && !remux && !encode;
    const edition = remux ? ['REMUX'] : fullDisc || inferredDisc ? ['Teljes lemez'] : encode ? ['Encode'] : [];
    const hdr = [
      /\b(?:hdr10plus|hdr10p)\b|\bhdr10\+/i.test(title) && 'HDR10+',
      /\bhdr10\b(?!\+)/i.test(title) && 'HDR10',
      /\bhdr\b/.test(words) && 'HDR',
      /\b(?:dv|dovi|dolby vision)\b/.test(words) && 'Dolby Vision',
      /\bhlg\b/.test(words) && 'HLG',
    ].filter(Boolean);
    return {
      ...seriesTags(title),
      resolution: words.match(/\b(?:480|576|720|1080|1440|2160|4320)p\b|\b1080i\b/g)
        || (/\b(?:uhd|4k)\b/.test(words) ? ['2160p'] : []),
      source: [
        (bluRay || discSize || discRip || fullDisc) && 'Blu-ray',
        /\bweb ?dl\b/.test(words) && 'WEB-DL',
        /\bweb ?rip\b/.test(words) && 'WEBRip',
        /\bhdtv\b/.test(words) && 'HDTV',
      ].filter(Boolean),
      edition,
      inferredDisc,
      hdr: hdr.length ? hdr : ['SDR'],
      team: releaseTeam(title),
    };
  }

  function matchesReleaseFilters(entry, filters) {
    return filters.every(({ key, value }) => entry.tags[key].includes(value));
  }

  function selectedReleaseFilters(group) {
    return group.releaseFilters
      .map(({ key, select }) => ({ key, value: select.value }))
      .filter(({ value }) => value);
  }

  function keepFilterPosition(anchor, update) {
    const top = anchor.getBoundingClientRect().top;
    update();
    if (!anchor.getClientRects().length) return;
    const shift = anchor.getBoundingClientRect().top - top;
    if (shift) window.scrollBy({ top: shift, behavior: 'instant' });
  }

  function createReleaseFilters(group, content) {
    const panel = document.createElement('details');
    panel.className = 'makeup-release-filters';
    const summary = document.createElement('summary');
    summary.textContent = 'Szűrők';
    const fields = document.createElement('div');
    fields.className = 'makeup-release-filter-fields';
    const seriesFields = document.createElement('div');
    seriesFields.className = 'makeup-series-filter-fields';
    group.seriesFields = seriesFields;
    group.releaseFilters = Object.entries({
      season: 'Évad',
      episode: 'Epizód',
      resolution: 'Felbontás',
      source: 'Forrás',
      edition: 'Kiadás',
      hdr: 'Dinamika',
      team: 'Release',
    }).map(([key, title]) => {
      const label = document.createElement('label');
      label.textContent = title;
      const select = document.createElement('select');
      select.className = 'makeup-button';
      select.setAttribute('aria-label', title);
      label.append(select);
      (key === 'season' || key === 'episode' ? seriesFields : fields).append(label);
      return { key, select, label };
    });
    group.releaseCount = document.createElement('span');
    group.releaseCount.setAttribute('role', 'status');
    fields.prepend(seriesFields);
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'makeup-button makeup-filter-reset';
    reset.textContent = 'Alaphelyzet';
    reset.addEventListener('click', () => {
      keepFilterPosition(reset, () => {
        for (const { select } of group.releaseFilters) select.value = '';
        refreshReleaseFilters(group);
        refreshTorrentList();
      });
    });
    fields.append(reset, group.releaseCount);
    const [{ select: season }, { select: episode }] = group.releaseFilters;
    fields.addEventListener('change', event => {
      if (event.target.tagName !== 'SELECT') return;
      keepFilterPosition(event.target, () => {
        if (event.target === season) episode.value = '';
        refreshReleaseFilters(group);
        refreshTorrentList();
      });
    });
    const body = document.createElement('div');
    body.className = 'makeup-release-filter-body';
    const clip = document.createElement('div');
    clip.append(fields);
    body.append(clip);
    panel.append(summary, body);
    content.append(panel);
    return panel;
  }

  function refreshReleaseFilters(group) {
    let hasOptions = false;
    const [{ select: season }] = group.releaseFilters;
    const allEntries = [...group.filterableEntries];
    const draft = [];
    let matchingEntries = allEntries;
    for (const filter of selectedReleaseFilters(group)) {
      const matches = matchingEntries.filter(entry => matchesReleaseFilters(entry, [filter]));
      if (matches.length) {
        draft.push(filter);
        matchingEntries = matches;
      }
    }

    for (const { key, select, label } of group.releaseFilters) {
      const selected = draft.find(filter => filter.key === key)?.value || '';
      const constraints = draft.filter(filter =>
        filter.key !== key && !(key === 'season' && filter.key === 'episode'));
      const entries = key === 'episode' && !season.value ? [] :
        allEntries.filter(entry => matchesReleaseFilters(entry, constraints));
      const available = new Set(entries.flatMap(({ tags }) => tags[key]));
      const values = key === 'hdr'
        ? ['SDR', 'HDR', 'HDR10', 'HDR10+', 'Dolby Vision', 'HLG'].filter(value => available.has(value))
        : [...available].sort((a, b) => a.localeCompare(b, 'hu', { numeric: true }));
      select.replaceChildren(new Option('Mindegy', ''), ...values.map(value => new Option(value, value)));
      select.value = selected;
      label.hidden = key === 'episode' ? !season.value : !values.length;
      hasOptions ||= values.length > 0;
    }
    group.seriesFields.hidden = season.options.length < 2;
    group.filterPanel.hidden = !group.canLoadVersions && (allEntries.length < 2 || !hasOptions);
  }

  function releaseYear(title) {
    const [name, tags] = title.split(/[ ._-]+(?:S\d{1,2}(?:E\d{1,3})?|\d{3,4}[pi]|UHD|BluRay|WEB(?:[ ._-]?(?:DL|Rip))?|BDRip|DVDRip)\b/i, 2);
    if (tags === undefined) return;
    // Take the last year before the release tags to handle titles that contain a year themselves.
    const years = [...name.matchAll(/(?:[ ._-]+\(?|\()((?:19|20)\d{2})(?=$|[ ._)-])/g)];
    return years.at(-1)?.[1];
  }

  function addEntry(group, $target, torrent, additionalVersion = false) {
    if (blocklistEnabled && group.imdbId) group.blocklistYear ||= releaseYear(torrent.title);
    const $row = $(torrent.row);
    const link = torrent.row.querySelector(releaseLink);
    if (link) {
      showFullTitle(link);
      if (theme === 'brutecore' || isDefaultTheme) {
        const label = link.querySelector('nobr') || link;
        const parts = label.textContent.split(/(?<=[._])/);
        label.replaceChildren();
        parts.forEach((part, index) => {
          if (index) label.append(document.createElement('wbr'));
          label.append(part);
        });
      }
    }
    const titleBar = torrent.row.querySelector('.tabla_szoveg');
    const tags = releaseTags(torrent.title);
    if (tags?.inferredDisc && titleBar) {
      const hint = document.createElement('span');
      hint.className = 'makeup-disc-hint';
      hint.title = 'Valószínűleg teljes lemez a kiadás neve alapján.';
      hint.setAttribute('aria-label', hint.title);
      hint.textContent = 'ⓘ';
      titleBar.append(hint);
    }
    if (titleBar) {
      const badges = titleBar.parentElement.querySelectorAll(
        '.torrent_new, .torrent_ok, .torrent_unchecked, .torrent_err, .torrent_gold, .torrent_hidden'
      );
      if (badges.length) {
        const statusIcons = document.createElement('span');
        statusIcons.className = 'makeup-status-icons';
        statusIcons.append(...badges);
        if (isSpooky) titleBar.after(statusIcons);
        else titleBar.append(statusIcons);
      }
    }
    if (hasCovers) $row.find('.box_feltolto2').remove();
    if (group.imdbId && !wideList) $row.find('.siterank').remove();
    if (wideList) {
      torrent.row.querySelectorAll('.siterank span[title]').forEach(showFullTitle);
    }
    if (group.cover && torrent.cover) {
      $row.find('.infobar').remove();
      $row.on('mouseenter', () => {
        if (!usableCover(torrent.cover) || group.cover.getAttribute('src') === torrent.cover) return;
        group.cover.src = torrent.cover;
        group.cover.hidden = false;
      });
    }
    const $extra = $row.find('.torrent_txt_also');
    if (!$extra.children().length) {
      $extra.remove();
      $row.find('.torrent_txt').removeClass('torrent_txt').addClass('torrent_txt2');
    }

    const $entry = $('<div class="makeup-entry">').prop('hidden', additionalVersion).append(torrent.row, torrent.detail).appendTo($target);
    group.entries.push({
      element: $entry[0],
      additionalVersion,
      id: torrent.id,
      title: torrent.title,
      size: $row.find('.box_meret2').text().trim(),
      seeders: $row.find('.box_s2').text().trim(),
      leechers: $row.find('.box_l2').text().trim(),
      uploadedText: Array.from($row.find('.box_feltoltve2')[0]?.childNodes || []).map(node => node.nodeName === 'BR' ? ' ' : node.textContent).join('').trim(),
      downloads: $row.find('.box_d2').text().trim().match(/^\d[\d ,.]*$/)?.[0] || '',
      rowClasses: $row.children('.box_nagy, .box_nagy2')[0]?.classList,
      detailClasses: torrent.detail?.classList,
      cover: torrent.cover,
      tags,
      normalizedTitle: normalizeTitle(torrent.title),
    });
  }

  function loadOtherVersions(group, $entries, id, $button, $feedback) {
    if ($button.prop('disabled') || group.versionsLoading) return;
    group.versionsLoading = true;
    group.versionsError = false;
    if (group.mobileDetail) updateMobileReleases(group);
    const loadError = 'A verziók lekérése sikertelen. Próbáld újra.';
    $button.prop('disabled', true);
    $feedback.text('Betöltés…');

    $.get(location.origin + '/ajax.php', { action: 'other_versions', id: group.imdbId.slice(2), fid: id, details: 1 }, null, 'html')
      .done((html) => {
        // A template keeps response resources and scripts inert while extracting text and IDs.
        const template = document.createElement('template');
        template.innerHTML = html;
        const response = template.content;
        const rows = response.querySelectorAll('.box_torrent_mini, .box_torrent_mini2, .box_torrent');
        const initialLength = group.entries.length;
        const existingIds = new Set(group.entries.map(entry => entry.id));
        const mobileGroup = Boolean(group.mobileCard && document.body.classList.contains('makeup-mobile'));
        let hasRelease = false;
        for (const row of rows) {
          const link = row.querySelector('.box_txt_ownfree a[href*="action=details"], .torrent_txt_mini a[href*="action=details"], .torrent_txt_mini2 a[href*="action=details"]')
            || row.querySelector('a[href*="torrents.php?action=details"]:not([href*="peers="])');
          const versionId = torrentId(link);
          if (!versionId) continue;
          hasRelease = true;
          if (existingIds.has(versionId) || (!mobileGroup && torrentIds.has(versionId))) continue;
          addEntry(group, $entries, createVersion(row, link, versionId), true);
          existingIds.add(versionId);
          if (!mobileGroup) torrentIds.add(versionId);
        }

        if (!hasRelease && (mobileGroup || rows.length || (html.trim() && !response.querySelector('.lista_mini_error, .lista_mini_all')))) {
          group.versionsError = true;
          $feedback.text(loadError);
          return;
        }
        group.versionsLoaded = true;
        const added = group.entries.length - initialLength;
        if (added) {
          const focused = document.activeElement;
          const panel = group.filterPanel;
          const anchor = focused === group.versionsButton ? focused
            : panel?.open && (panel.contains(focused) ? focused : panel.firstElementChild);
          const bounds = anchor && anchor.getBoundingClientRect();
          if (bounds && bounds.bottom > 0 && bounds.top < window.innerHeight) {
            keepFilterPosition(anchor, refreshTorrentList);
          } else {
            refreshTorrentList();
          }
        }
        $feedback.text(added ? `Új verziók betöltve: ${added}` : 'Nincs új verzió.');
      })
      .fail(() => {
        group.versionsError = true;
        $feedback.text(loadError);
      })
      .always(() => {
        group.versionsLoading = false;
        $button.prop('disabled', false);
        if (group.mobileCard) refreshTorrentList();
      });
  }

  function createVersion(source, link, id) {
    const title = link.title || link.textContent.trim();
    const $row = $(`
      <div class="box_torrent">
        <div class="box_alap_img"></div>
        <div class="box_nagy2">
          <div class="box_nev2">
            <div class="tabla_szoveg">
              <div class="torrent_konyvjelzo2" style="cursor:pointer"></div>
              <div class="torrent_txt2"><a></a></div>
            </div>
          </div>
          <div class="box_feltoltve2"></div><div class="box_meret2"></div>
          <div class="box_d2"></div><div class="box_s2"></div><div class="box_l2"></div>
        </div>
      </div>
    `);
    $row.find('.torrent_txt2 a').attr({
      href: 'torrents.php?action=details&id=' + id,
      onclick: `torrent(${id}); return false;`,
      title,
    }).text(title);
    $row.find('.torrent_konyvjelzo2').attr('onclick', `konyvjelzo('${id}');`);

    const icon = source.querySelector('.box_alap_img img');
    const iconUrl = mediaUrl(icon?.getAttribute('src'), 'icon');
    if (iconUrl) $row.find('.box_alap_img').append(createImage(iconUrl, icon.alt, icon.title));
    const uploaded = source.querySelector('.box_feltoltve_other_short, .box_feltoltve2_short, .box_feltoltve2');
    if (uploaded) {
      const $date = $row.find('.box_feltoltve2');
      for (const part of uploaded.childNodes) {
        $date.append(part.nodeName === 'BR' ? $('<br>') : document.createTextNode(part.textContent));
      }
    }
    for (const column of ['.box_meret2', '.box_d2', '.box_s2', '.box_l2']) {
      $row.find(column).text(source.querySelector(column)?.textContent.trim() || '');
    }
    const detail = $('<div class="torrent_lenyilo" style="display:none">').attr('id', id)[0];
    return { row: $row[0], detail, title, id };
  }
})();
