  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'makeup-toggle';
  toggle.textContent = originalView ? 'Makeup nézet' : 'Eredeti nézet';
  toggle.classList.toggle('makeup-toggle-active', !originalView);
  toggle.addEventListener('click', async () => {
    await platform.setValue(viewKey, originalView ? 'covers' : 'original');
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
      src: url("${platform.asset("fonts/creepster/Creepster-Regular.ttf")}") format("truetype");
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
      choice.addEventListener('click', async () => {
        if (currentView === key) return;
        await platform.setValue(viewKey, key);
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
      input.addEventListener('change', async () => {
        if (input.disabled || !capabilities[capability]) return;
        await platform.setValue(key, input.checked);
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
    const version = platform.version;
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
