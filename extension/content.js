(async function () {
  if (!document.getElementById('main_all')) return;
  const platform = await createExtensionPlatform();
  if (platform) runMakeup(platform);
})().catch(console.error);
