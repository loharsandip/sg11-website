#!/usr/bin/env python3
"""Share images for the section pages: assets/share/design.jpg, mindfulness.jpg, passion.jpg (1200x630).
Same look as the case-study cards. Needs the @fontsource fonts (see make_share_images.py)."""
import os, pathlib, colorsys, json, re
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONT_DIR = pathlib.Path(os.environ.get("FONT_DIR", "/tmp/fonts/node_modules/@fontsource"))
SERIF = str(FONT_DIR / "newsreader/files/newsreader-latin-400-normal.woff")
SANS = str(FONT_DIR / "albert-sans/files/albert-sans-latin-500-normal.woff")
W, H = 1200, 630
INK, MUTE = (244, 242, 238), (170, 168, 186)
SRC = ROOT / "index.src.html"
P = {p["slug"]: p for p in json.loads(re.search(r'id="projects-data">(.*?)</script>', SRC.read_text(encoding="utf8"), re.S).group(1))}
A = ROOT / "assets"
SECTIONS = [
  dict(slug="design", hue=275, eyebrow="DESIGN  ·  PORTFOLIO", title="Product design for healthcare, enterprise and fintech",
       sub="Senior Product Designer  ·  sg11.in", crop=False,
       shots=[A/"athena"/P["athena"]["thumb"][0], A/"ecg"/P["ecg-dashboard"]["thumb"][0]]),
  dict(slug="mindfulness", hue=35, eyebrow="MINDFULNESS  ·  ART OF LIVING", title="Meditation, yoga and healing sessions",
       sub="Art of Living faculty  ·  sg11.in", crop=True, shots=[A/"mindfulness"/"happiness.webp", A/"mindfulness"/"yoga.webp"]),
  dict(slug="passion", hue=80, eyebrow="PASSIONS", title="Music, sport and photography",
       sub="Beyond design and teaching  ·  sg11.in", crop=True, shots=[A/"passion"/"events.webp", A/"passion"/"guitar.webp"]),
]
def wrap(d, text, font, width):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if d.textlength(t, font=font) <= width: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines
def card(path, box, crop):
    im = Image.open(path).convert("RGB")
    if crop: im = ImageOps.fit(im, box, Image.LANCZOS, centering=(.5, .3))
    else:
        r = min(box[0]/im.width, box[1]/im.height); im = im.resize((int(im.width*r), int(im.height*r)), Image.LANCZOS)
    m = Image.new("L", im.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, *im.size), 20, fill=255)
    return im, m
for s in SECTIONS:
    base = Image.new("RGB", (W, H), (11, 12, 20))
    r, g, b = [int(c*255) for c in colorsys.hls_to_rgb(s["hue"]/360, .42, .7)]
    gl = Image.new("L", (W, H), 0); ImageDraw.Draw(gl).ellipse((600, -200, 1400, 520), fill=120); gl = gl.filter(ImageFilter.GaussianBlur(120))
    base = Image.composite(Image.new("RGB", (W, H), (r, g, b)), base, gl)
    back, bm = card(s["shots"][0], (430, 300), s["crop"]); front, fm = card(s["shots"][1], (430, 300), s["crop"])
    for im, m, x, y in ((back, bm, 1140-back.width, 56), (front, fm, 640, 574-front.height)):
        sh = Image.new("RGBA", (im.width+80, im.height+80), (0, 0, 0, 0))
        ImageDraw.Draw(sh).rounded_rectangle((40, 50, 40+im.width, 50+im.height), 20, fill=(0, 0, 0, 150))
        sh = sh.filter(ImageFilter.GaussianBlur(18)); base.paste(sh, (x-40, y-40), sh); base.paste(im, (x, y), m)
    d = ImageDraw.Draw(base)
    f_eb = ImageFont.truetype(SANS, 21); f_t = ImageFont.truetype(SERIF, 60); f_n = ImageFont.truetype(SANS, 27); f_s = ImageFont.truetype(SANS, 21)
    x, y = 64, 96
    d.rectangle((x, y+4, x+12, y+16), fill=(r, g, b)); d.text((x+28, y), s["eyebrow"], font=f_eb, fill=MUTE)
    ty = 168
    for ln in wrap(d, s["title"], f_t, 540)[:5]: d.text((x, ty), ln, font=f_t, fill=INK); ty += 72
    d.text((x, 500), "Sandip Gadilohar", font=f_n, fill=INK); d.text((x, 540), s["sub"], font=f_s, fill=MUTE)
    out = ROOT/"assets"/"share"/f"{s['slug']}.jpg"; base.save(out, "JPEG", quality=84, optimize=True, progressive=True); print(s["slug"], out.stat().st_size//1024, "KB")
