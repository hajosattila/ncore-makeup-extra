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
  const savedView = platform.getValue(viewKey, 'covers');
  let currentView = ['covers', 'list', 'original'].includes(savedView) ? savedView : 'covers';
  if (!platform.getValue(migrationKey, false)) {
    if (platform.getValue('makeupEnabled', true) === false) {
      currentView = 'original';
      platform.setValue(viewKey, currentView);
    }
    platform.setValue(migrationKey, true);
  }
  const originalView = currentView === 'original';
  const wideList = currentView === 'list';
  function viewCapabilities(view) {
    return {
      releaseFilters: view === 'covers',
      blocklist: view === 'covers',
      hideCoverless: view === 'covers',
      hideAds: true,
    };
  }
  const capabilities = viewCapabilities(currentView);
  const hideAdsKey = 'hideAdBanners';
  const hideCoverlessKey = 'hideCoverless';
  const blocklistEnabledKey = 'blocklistEnabled';
  const releaseFiltersKey = 'releaseFiltersEnabled';
  const savedHideAds = platform.getValue(hideAdsKey, false);
  const savedHideCoverless = platform.getValue(hideCoverlessKey, false);
  const savedBlocklist = platform.getValue(blocklistEnabledKey, true);
  const savedReleaseFilters = platform.getValue(releaseFiltersKey, true);
  const hideAds = savedHideAds && capabilities.hideAds;
  const hideCoverless = savedHideCoverless && capabilities.hideCoverless;
  const blocklistEnabled = savedBlocklist && capabilities.blocklist;
  const releaseFiltersEnabled = savedReleaseFilters && capabilities.releaseFilters;
