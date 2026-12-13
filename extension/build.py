"""Build the Chrome Web Store package from the checked-in userscript."""
import json
import re
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

EXTENSION = Path(__file__).resolve().parent
ROOT = EXTENSION.parent
DIST = EXTENSION / "dist"


def build():
    source = (ROOT / "makeup.user.js").read_text(encoding="utf-8")
    header, body = source.split("// ==/UserScript==", 1)
    version = re.search(r"^// @version\s+(\S+)$", header, re.MULTILINE)[1]
    matches = re.findall(r"^// @match\s+(\S+)$", header, re.MULTILINE)
    icon_paths = {str(size): f"icons/{size}.png" for size in (16, 32, 48, 128)}

    assets = {
        "fonts/creepster/Creepster-Regular.ttf": (
            "https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/"
            "fonts/creepster/Creepster-Regular.ttf"
        ),
    }
    for image in sorted((ROOT / "images").glob("xmas-*.png")):
        path = image.relative_to(ROOT).as_posix()
        url = "https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/theme/default/" + path
        if url in body:
            assets[path] = url
    for path, url in assets.items():
        body = body.replace(url, "${chrome.runtime.getURL('" + path + "')}")
    if "https://raw.githubusercontent.com/" in body:
        raise ValueError("A GitHub asset URL was left in the content script")

    manifest = {
        "manifest_version": 3,
        "name": "nCore Makeup Extra",
        "version": version,
        "description": "Szélesebb nCore-felület, IMDb-alapú találatcsoportosítás és kiadásszűrők.",
        "icons": icon_paths,
        "permissions": ["storage"],
        "host_permissions": ["https://v3.sg.media-imdb.com/*"],
        "background": {"service_worker": "background.js"},
        "content_scripts": [{
            "matches": matches,
            "js": ["vendor/jquery.min.js", "makeup.js"],
            "run_at": "document_idle",
        }],
        "web_accessible_resources": [{
            "resources": list(assets),
            "matches": ["https://ncore.pro/*"],
        }],
    }
    content = (EXTENSION / "compat.js").read_text(encoding="utf-8")
    content = content.replace("  // The build inserts the userscript body here.\n", body)
    DIST.mkdir(exist_ok=True)
    package = DIST / f"ncore-makeup-extra-chrome-{version}.zip"
    with ZipFile(package, "w", ZIP_DEFLATED) as archive:
        archive.writestr("manifest.json", json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
        archive.writestr("makeup.js", content)
        archive.write(ROOT / "LICENSE", "LICENSE")
        archive.write(ROOT / "fonts/creepster/OFL.txt", "fonts/creepster/OFL.txt")
        for path in assets:
            archive.write(ROOT / path, path)
        for path in ("background.js", "vendor/jquery.min.js", "vendor/jquery.LICENSE.txt", *icon_paths.values()):
            archive.write(EXTENSION / path, path)
    print(package)


if __name__ == "__main__":
    build()
