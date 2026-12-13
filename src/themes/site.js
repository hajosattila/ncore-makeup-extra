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
        url("${platform.asset("images/xmas-surround-left.png")}")
          calc(50% - var(--makeup-xmas-surround-offset)) top repeat-y,
        url("${platform.asset("images/xmas-surround-right.png")}")
          calc(50% + var(--makeup-xmas-surround-offset)) top repeat-y,
        url("${platform.asset("images/xmas-page-tile.png")}")
          center top repeat;
    }
    .makeup-xmas #container {
      background:
        url("${platform.asset("images/xmas-frame-left.png")}")
          left top / var(--makeup-site-gutter) 54px repeat-y,
        url("${platform.asset("images/xmas-frame-right.png")}")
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
