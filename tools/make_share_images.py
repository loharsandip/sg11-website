#!/usr/bin/env python3
"""Generate one 1200x630 share image per case study into assets/share/<slug>.jpg.

Reads the project list from the #projects-data JSON in index.src.html (falls back to index.html).
Fonts: set FONT_DIR to a folder holding newsreader-latin-400-normal.woff and
albert-sans-latin-500-normal.woff (from the @fontsource npm packages).
Usage: FONT_DIR=/path python3 tools/make_share_images.py
"""
import json, re, os, pathlib, colorsys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "index.src.html"
if not SRC.exists(): SRC = ROOT / "index.html"
FONT_DIR = pathlib.Path(os.environ.get("FONT_DIR", "/tmp/fonts/node_modules/@fontsource"))
SERIF = str(FONT_DIR / "newsreader/files/newsreader-latin-400-normal.woff")
SANS = str(FONT_DIR / "albert-sans/files/albert-sans-latin-500-normal.woff")
W, H = 1200, 630
INK, MUTE = (244, 242, 238), (170, 168, 186)

P = json.loads(re.search(r'id="projects-data">(.*?)</script>', SRC.read_text(encoding="utf8"), re.S).group(1))

def wrap(draw, text, font, width):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=font) <= width: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines

def card(path, box):
    im = Image.open(path).convert("RGB"); bw, bh = box
    r = min(bw / im.width, bh / im.height); im = im.resize((int(im.width * r), int(im.height * r)), Image.LANCZOS)
    m = Image.new("L", im.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, *im.size), 20, fill=255)
    return im, m

for pr in P:
    slug, hue = pr["slug"], pr["hue"]
    base = Image.new("RGB", (W, H), (11, 12, 20))
    glow = Image.new("RGB", (W, H), (11, 12, 20))
    r, g, b = [int(c * 255) for c in colorsys.hls_to_rgb(hue / 360, .42, .7)]
    gl = Image.new("L", (W, H), 0); ImageDraw.Draw(gl).ellipse((600, -200, 1400, 520), fill=120); gl = gl.filter(ImageFilter.GaussianBlur(120))
    base = Image.composite(Image.new("RGB", (W, H), (r, g, b)), base, gl)
    d = ImageDraw.Draw(base)
    # screens
    d_dir = pr.get("dir") or slug
    shots = [ROOT / "assets" / d_dir / f for f in pr["thumb"][:2]]
    back, bm = card(shots[0], (430, 300)); front, fm = card(shots[1], (430, 300))
    bx, by = 1140 - back.width, 56
    fx, fy = 640, 574 - front.height
    for im, m, x, y in ((back, bm, bx, by), (front, fm, fx, fy)):
        sh = Image.new("RGBA", (im.width + 80, im.height + 80), (0, 0, 0, 0))
        ImageDraw.Draw(sh).rounded_rectangle((40, 50, 40 + im.width, 50 + im.height), 20, fill=(0, 0, 0, 150))
        sh = sh.filter(ImageFilter.GaussianBlur(18)); base.paste(sh, (x - 40, y - 40), sh)
        base.paste(im, (x, y), m)
    d = ImageDraw.Draw(base)
    # text
    ew = pr["kind"].split(" · ")
    eyebrow = ("EY · DIGI SECRETARIAL COMPLIANCE TOOL" if slug.startswith("ecg") else " · ".join(ew[:2]).upper())
    f_eb = ImageFont.truetype(SANS, 21); f_t = ImageFont.truetype(SERIF, 60); f_n = ImageFont.truetype(SANS, 27); f_s = ImageFont.truetype(SANS, 21)
    x = 64; y = 96
    d.rectangle((x, y + 4, x + 12, y + 16), fill=(255, 230, 0) if slug.startswith("ecg") else (r, g, b))
    d.text((x + 28, y), eyebrow, font=f_eb, fill=MUTE)
    lines = wrap(d, pr["title"], f_t, 540)
    ty = 168
    for ln in lines[:5]:
        d.text((x, ty), ln, font=f_t, fill=INK); ty += 72
    d.text((x, 500), "Sandip Gadilohar", font=f_n, fill=INK)
    d.text((x, 540), "Senior Product Designer  ·  sg11.in", font=f_s, fill=MUTE)
    out = ROOT / "assets" / "share" / f"{slug}.jpg"
    base.save(out, "JPEG", quality=84, optimize=True, progressive=True)
    print(slug, out.stat().st_size // 1024, "KB", len(lines), "title lines")
