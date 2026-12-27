# Desktop userscript privacy

[Magyar](PRIVACY.md) · [Legal disclaimer](DISCLAIMER.en.md)

Last updated 2026-12-27. This notice covers the stable desktop userscript on `main` and the desktop test channel on `testing`. The [archived browser-extension notice](docs/archive/BROWSER_EXTENSION_PRIVACY.md) belongs to a separate project track.

## What stays in the browser

The userscript manager stores the language, view, migration marker, settings tab, last-seen version and feature switches. It also stores manual and automatic blocklist rules, display titles and cached release years keyed by IMDb ID. Rules may contain keywords you entered. The audited cache has no automatic expiry. The page's sessionStorage holds a temporary menu-restoration marker keyed by the page path and query, which the script removes when restoring the menu.

## Requests and external services

| Trigger | Destination and data |
| --- | --- |
| Related releases | A same-origin nCore GET sends the numeric IMDb identifier and nCore torrent ID. The browser handles the existing nCore session for this request. The script does not read or manually attach the session cookie. Native actions and navigation remain subject to nCore's controls. |
| Missing blocklist year | The IMDb suggestion endpoint at `v3.sg.media-imdb.com` receives the validated IMDb title ID. The request uses the manager's anonymous option and a five-second timeout. The script caches a verified year. It does not explicitly send a blocklist keyword, title or nCore account field. |
| Covers and icons | Allowed cover URLs at `nc-img.burst.sh` and theme icon URLs on nCore hosts are loaded by the browser. Script-created images use a no-referrer policy. Cover paths can identify viewed content. |
| Theme fonts and artwork | CSS loads the Creepster font and selected Christmas artwork from GitHub Raw, and native theme graphics from `static.ncore.pro` where used. Browser and page policies govern credentials and referrers on these CSS requests. |
| Installation, dependencies and updates | The manager obtains the userscript and checks its channel's update URL on GitHub Raw, subject to manager settings. It loads pinned jQuery 4.0.0 from cdnjs. The metadata includes a SHA-256 integrity fragment. Enforcement depends on the manager. |
| Optional support and external links | A user action can open a Ko-fi frame with a no-referrer policy or navigate directly to Ko-fi. Repository and changelog links open GitHub. Optional Direct Links rewrites existing redirects into HTTP(S) destination links with no-referrer behavior. Clicking a link contacts its destination, which can apply its own policies. |

Third-party requests can expose ordinary network information such as IP addresses. The audited desktop source contains no project-operated telemetry collector and no code that reads nCore passwords for use by the script. It processes website content within the matched pages. Request headers, cookies, redirect handling and retention by external services were not measured in authenticated browser sessions. An anonymous request setting or a no-referrer policy does not eliminate all identifying information.

## Your controls

You can edit or remove blocklist rules and change feature switches in MAKEUP. The update-notification setting controls the in-page notice. Your userscript manager controls script activation and automatic updates. To clear stored script data, use the manager's storage controls or check its uninstall behavior. Synchronization and deletion behavior depend on the manager. You can clear the nCore tab's session storage through browser controls. Clearing local data does not delete records held by external services.

For privacy inquiries, use [GitHub Issues](https://github.com/hajosattila/ncore-makeup-extra/issues). For a sensitive matter, use a brief, non-sensitive message to request a private contact channel. Share details once that channel is agreed. Use the [security guidance](SECURITY.md) for vulnerabilities.
