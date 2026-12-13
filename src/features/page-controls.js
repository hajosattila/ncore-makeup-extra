  const pageControlStyle = document.createElement('style');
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
  pageControlStyle.textContent = `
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
    .makeup-thanks-list summary {
      cursor: pointer;
      width: fit-content;
    }
    .makeup-thanks-list summary + div {
      margin-top: 6px;
    }
  `;
  document.head.append(pageControlStyle);
