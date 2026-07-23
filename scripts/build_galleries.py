#!/usr/bin/env python3
"""Generate gallery manifests and thumbnails for the photo pages.

For each gallery directory this script:
  1. Builds a thumbnail (max 900px, JPEG) for every image into <dir>/thumbs/
  2. Writes <dir>/manifest.json listing images newest-first (by git commit
     date, falling back to file mtime for untracked files)

Captions:
  - assets/food: the filename IS the caption ("Birria Tacos.jpg" -> "Birria Tacos")
  - assets/me:   captions come from assets/me/captions.json; files without an
                 entry appear uncaptioned

Run it locally to preview (`python3 scripts/build_galleries.py`), but you
normally don't have to: the GitHub Actions deploy runs it on every push.
Requires Pillow for thumbnails (pip install Pillow); without it, full-size
images are used as their own thumbnails.
"""

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"}
SKIP_DIRS = {"thumbs", "extra"}
THUMB_MAX = 900

GALLERIES = {
    "assets/food": "filename",
    "assets/me": "captions.json",
}

try:
    from PIL import Image, ImageOps
except ImportError:
    Image = None
    print("Pillow not installed — skipping thumbnails (full-size images will be used).")


def git_timestamp(path: Path) -> int:
    try:
        out = subprocess.run(
            ["git", "log", "-1", "--format=%ct", "--", str(path.relative_to(ROOT))],
            cwd=ROOT, capture_output=True, text=True, check=True,
        ).stdout.strip()
        if out:
            return int(out)
    except (subprocess.CalledProcessError, ValueError):
        pass
    return int(path.stat().st_mtime)


def make_thumb(src: Path, thumb_dir: Path) -> str | None:
    if Image is None:
        return None
    thumb_dir.mkdir(exist_ok=True)
    dest = thumb_dir / (src.stem + ".jpg")
    if dest.exists() and dest.stat().st_mtime >= src.stat().st_mtime:
        return f"thumbs/{dest.name}"
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)
        im.thumbnail((THUMB_MAX, THUMB_MAX))
        im.convert("RGB").save(dest, "JPEG", quality=82, optimize=True)
    print(f"  thumb: {dest.relative_to(ROOT)}")
    return f"thumbs/{dest.name}"


def build(gallery: str, caption_mode: str) -> None:
    gdir = ROOT / gallery
    if not gdir.is_dir():
        print(f"skipping {gallery} (missing)")
        return
    print(f"building {gallery}")

    captions = {}
    if caption_mode == "captions.json":
        cap_file = gdir / "captions.json"
        if cap_file.exists():
            captions = json.loads(cap_file.read_text())

    images = [
        p for p in gdir.iterdir()
        if p.is_file() and p.suffix.lower() in IMAGE_EXTS and not p.name.startswith(".")
    ]
    images.sort(key=git_timestamp, reverse=True)

    manifest = []
    for img in images:
        caption = img.stem if caption_mode == "filename" else captions.get(img.name, "")
        manifest.append({
            "src": img.name,
            "thumb": make_thumb(img, gdir / "thumbs") or img.name,
            "caption": caption,
        })

    (gdir / "manifest.json").write_text(json.dumps(manifest, indent=2))
    print(f"  {len(manifest)} images -> {gallery}/manifest.json")


if __name__ == "__main__":
    for gallery, mode in GALLERIES.items():
        build(gallery, mode)
    print("done.")
    sys.exit(0)
