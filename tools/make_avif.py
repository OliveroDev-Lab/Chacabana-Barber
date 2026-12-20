#!/usr/bin/env python3
"""Genera versiones AVIF (más ligeras) junto a cada WebP del sitio.

Uso:  python3 tools/make_avif.py
- images/gallery/{thumb,full}/*.webp  -> .avif
- videos/*-thumb.webp, *-poster.webp  -> .avif
- images/hero.webp                    -> hero.avif + hero-800.webp / hero-800.avif (móvil)
Los WebP originales se conservan como respaldo (<picture> los usa si no hay AVIF).
Requiere Pillow >= 11.3 (incluye AVIF).
"""
import glob, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Q = 50

def to_avif(src, dst=None, width=None, q=Q):
    dst = dst or os.path.splitext(src)[0] + ".avif"
    if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src) and not width:
        return 0
    im = Image.open(src).convert("RGB")
    if width and im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    ext = os.path.splitext(dst)[1]
    if ext == ".avif":
        im.save(dst, quality=q, speed=6)
    else:
        im.save(dst, quality=80, method=6)
    return 1

n = 0
for pat in ("images/gallery/thumb/*.webp", "images/gallery/full/*.webp",
            "videos/*-thumb.webp", "videos/*-poster.webp"):
    for f in sorted(glob.glob(os.path.join(ROOT, pat))):
        n += to_avif(f)

hero = os.path.join(ROOT, "images/hero.webp")
if os.path.exists(hero):
    n += to_avif(hero, q=45)
    n += to_avif(hero, os.path.join(ROOT, "images/hero-800.avif"), width=800, q=45)
    n += to_avif(hero, os.path.join(ROOT, "images/hero-800.webp"), width=800)
print("generados:", n)
