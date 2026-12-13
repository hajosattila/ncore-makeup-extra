"""Build the userscript, Chromium ZIP and Firefox ZIP from the shared source."""
import argparse
import json
import re
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

EXTENSION = Path(__file__).resolve().parent
ROOT = EXTENSION.parent
SOURCE = ROOT / "src"
DIST = ROOT / "dist"

# These files share one private scope. The order follows the page's startup sequence.
CORE_FILES = (
    "core/start.js",
    "features/page-controls.js",
    "features/header.js",
    "themes/site.js",
    "features/torrents.js",
)
EXTENSION_FILES = (
    "background.js", "worker.js", "settings.js", "options.html",
    "popup/index.html", "popup/ui.css", "popup/ui.js", "popup/hu.js",
    "vendor/jquery.min.js", "vendor/jquery.LICENSE.txt",
)


def read(path):
    return path.read_text(encoding="utf-8")


def bundle(adapter, entry=None):
    shared_files = (
        path for path in CORE_FILES
        if adapter == "userscript" or path != "features/header.js"
    )
    core = "\n".join(read(SOURCE / path).rstrip() for path in shared_files)
    code = read(SOURCE / "adapters" / f"{adapter}.js")
    if entry:
        code += "\n" + read(entry)
    return (
        "(() => {\n'use strict';\n\nfunction runMakeup(platform) {\n"
        + core + "\n}\n\n" + code + "})();\n"
    )


def add(archive, name, data):
    archive.writestr(ZipInfo(name), data, compress_type=ZIP_DEFLATED)


def package(target, content, metadata):
    manifest = json.loads(read(EXTENSION / "manifest.json"))
    matches = re.findall(r"^// @match\s+(\S+)$", metadata, re.MULTILINE)
    if manifest["content_scripts"][0]["matches"] != matches:
        raise ValueError("A manifest és a userscript URL-mintái eltérnek.")

    if target == "firefox":
        manifest["background"] = {"scripts": ["settings.js", "background.js"]}
        manifest["browser_specific_settings"] = {"gecko": {
            "id": "ncore-makeup-extra@hajosattila.github.io",
            "strict_min_version": "140.0",
            "data_collection_permissions": {"required": ["websiteActivity"]},
        }}
    assets = manifest["web_accessible_resources"][0]["resources"]
    if set(assets) != set(re.findall(r'platform\.asset\("([^"]+)"\)', content)):
        raise ValueError("A manifest és a csomagolt témaeszközök eltérnek.")

    with ZipFile(DIST / f"{target}.zip", "w") as archive:
        add(archive, "manifest.json", json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
        add(archive, "content.js", content)
        for path in ("LICENSE", "CHANGELOG.md", *assets):
            add(archive, path, (ROOT / path).read_bytes())
        for path in (*EXTENSION_FILES, *manifest["icons"].values()):
            if path != "worker.js" or target == "chromium":
                add(archive, path, (EXTENSION / path).read_bytes())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write-userscript", action="store_true")
    mode.add_argument("--check-userscript", action="store_true")
    args = parser.parse_args()
    metadata = read(SOURCE / "adapters/userscript.meta.js")
    userscript = metadata + "\n" + bundle("userscript")
    install_file = ROOT / "makeup.user.js"
    if args.write_userscript:
        install_file.write_text(userscript, encoding="utf-8", newline="\n")
    if args.check_userscript and install_file.read_bytes() != userscript.encode("utf-8"):
        parser.error("A makeup.user.js elavult. Futtasd: npm run update:userscript")

    DIST.mkdir(exist_ok=True)
    (DIST / "makeup.user.js").write_text(userscript, encoding="utf-8", newline="\n")
    content = bundle("extension", EXTENSION / "content.js")
    for target in ("chromium", "firefox"):
        package(target, content, metadata)
    print("dist/makeup.user.js, dist/chromium.zip, dist/firefox.zip")


if __name__ == "__main__":
    main()
