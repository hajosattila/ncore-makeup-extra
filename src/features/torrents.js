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
  let blocklist = blocklistEnabled ? platform.getValue(blocklistKey, '') : '';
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
  if (blocklistEnabled) $list.append($blocklistFallback);
  refreshTorrentList();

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
    platform.setValue(blocklistKey, blocklist);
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
    if (!/^tt\d{7,}$/.test(id) || !platform.request) return Promise.resolve();
    const cacheKey = 'blocklistImdbYear:' + id;
    const cached = platform.getValue(cacheKey, null);
    if (Number.isInteger(cached)) return Promise.resolve(cached);
    if (!imdbYearRequests.has(id)) {
      const request = imdbYearQueue.then(() => new Promise(resolve => {
        platform.request({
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
              platform.setValue(cacheKey, year);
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
    $blocklistFallback.prop('hidden', !anchoredHere && (hasVisibleTrigger || !blocklist));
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
      $button.on('click', () => {
        group.showOtherVersions = $button.attr('aria-expanded') !== 'true';
        keepFilterPosition(group.versionsButton, refreshTorrentList);
        if (group.showOtherVersions && !group.versionsLoaded) load();
      });
      group.filterPanel?.addEventListener('toggle', () => {
        if (group.filterPanel.open && !group.versionsLoaded) load();
      });
    }

    if (blocklistEnabled) {
      group.hasBlocklistTrigger = true;
      const release = first.title.match(/^(.+?)[ ._-]+(?:((?:19|20)\d{2})[ ._-]+)?(?:S\d{1,2}(?:E\d{1,3})?|\d{3,4}[pi]|UHD|BluRay|WEB(?:[ ._-]?(?:DL|Rip))?|BDRip|DVDRip)\b/i);
      group.blocklistTitle = (catalogTitle || release?.[1].replace(/[._]+/g, ' ') || first.title).trim();
      const $split = $('<div class="makeup-hide-split">').appendTo($actions);
      $('<button type="button" class="makeup-button">Tartalom elrejtése</button>').appendTo($split).on('click', () => {
        const { blocklistTitle: title, blocklistYear: year } = group;
        const label = [title, year && !title.endsWith('(' + year + ')') ? year : ''].filter(Boolean).join(', ');
        saveBlocklist([blocklist, label ? first.imdbId + ' (' + label + ')' : first.imdbId].filter(Boolean).join('\n'));
        const nextTrigger = $list.find('[aria-controls="makeup-blocklist-panel"]:visible')[0];
        nextTrigger?.focus();
      });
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
      rowClasses: $row.children('.box_nagy, .box_nagy2')[0]?.classList,
      detailClasses: torrent.detail?.classList,
      cover: torrent.cover,
      tags,
      normalizedTitle: normalizeTitle(torrent.title),
    });
  }

  function loadOtherVersions(group, $entries, id, $button, $feedback) {
    if ($button.prop('disabled')) return;
    const loadError = 'A verziók lekérése sikertelen. Próbáld újra.';
    $button.prop('disabled', true);
    $feedback.text('Betöltés…');

    $.get(location.origin + '/ajax.php', { action: 'other_versions', id: group.imdbId.slice(2), fid: id, details: 1 }, null, 'html')
      .done((html) => {
        // A template keeps response resources and scripts inert while extracting text and IDs.
        const template = document.createElement('template');
        template.innerHTML = html;
        const response = template.content;
        const rows = response.querySelectorAll('.box_torrent_mini, .box_torrent_mini2');
        const initialLength = group.entries.length;
        let hasRelease = false;
        for (const row of rows) {
          const link = row.querySelector('.box_txt_ownfree a[href*="action=details"], .torrent_txt_mini a[href*="action=details"], .torrent_txt_mini2 a[href*="action=details"]')
            || row.querySelector('a[href*="torrents.php?action=details"]:not([href*="peers="])');
          const versionId = torrentId(link);
          if (!versionId) continue;
          hasRelease = true;
          if (torrentIds.has(versionId)) continue;

          addEntry(group, $entries, createVersion(row, link, versionId), true);
          torrentIds.add(versionId);
        }

        if (!hasRelease && (rows.length || (html.trim() && !response.querySelector('.lista_mini_error, .lista_mini_all')))) {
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
      .fail(() => $feedback.text(loadError))
      .always(() => $button.prop('disabled', false));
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
    return { row: $row[0], detail, title };
  }
