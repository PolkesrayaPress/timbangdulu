#!/usr/bin/env python3
"""Build WordPress installation archives from the tracked source folders."""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
import re


ROOT = Path(__file__).resolve().parent.parent
PLUGINS = ROOT / "wordpress/wp-content/plugins"
THEMES = ROOT / "wordpress/wp-content/themes"
OUTPUT = ROOT / "dist"


def version(pattern: str, source: Path) -> str:
    match = re.search(pattern, source.read_text(encoding="utf-8"), flags=re.MULTILINE)
    if match is None:
        raise ValueError(f"Version missing in {source.relative_to(ROOT)}")
    return match.group(1)


def build(source: Path, archive: Path) -> None:
    files = sorted(p for p in source.rglob("*") if p.is_file())
    if not files:
        raise ValueError(f"No files in {source}")
    OUTPUT.mkdir(exist_ok=True)
    with ZipFile(archive, "w", compression=ZIP_DEFLATED) as package:
        for path in files:
            package.write(path, path.relative_to(source.parent).as_posix())
    with ZipFile(archive) as package:
        if package.testzip() is not None:
            raise ValueError(f"Corrupt ZIP: {archive}")
        for path in files:
            member = path.relative_to(source.parent).as_posix()
            if package.read(member) != path.read_bytes():
                raise ValueError(f"Mismatch: {member}")
    print(f"Created {archive.relative_to(ROOT)} ({len(files)} files)")


def main() -> None:
    plugin = PLUGINS / "timbang-dulu"
    theme = THEMES / "timbang-dulu-theme"
    pv = version(r"^ \* Version: ([0-9.]+)$", plugin / "timbang-dulu.php")
    tv = version(r"^Version: ([0-9.]+)$", theme / "style.css")
    if version(r"^define\('TIMBANG_DULU_VERSION', '([0-9.]+)'\);$", plugin / "timbang-dulu.php") != pv:
        raise ValueError("Plugin header and constant disagree")
    if f"tdv={pv}" not in (plugin / "app/manifest.json").read_text(encoding="utf-8"):
        raise ValueError("PWA manifest version disagrees")
    if f"const VERSION = '{pv}'" not in (plugin / "app/sw.js").read_text(encoding="utf-8"):
        raise ValueError("Service worker version disagrees")
    build(plugin, OUTPUT / f"timbang-dulu-wordpress-{pv}.zip")
    build(theme, OUTPUT / f"timbang-dulu-theme-{tv}.zip")


if __name__ == "__main__":
    main()

