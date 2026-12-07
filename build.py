#!/usr/bin/env python3
"""Generate the per-page entry files from index.html.

index.html is the single source of truth (home page + all sections + router).
Each section also gets its own crawlable URL (/design/, /mindfulness/, /passion/)
with its own <title>, description, canonical and social tags, and with its own
section visible in the static HTML.

Usage (after any edit to index.html):   python3 build.py
Also regenerates sitemap.xml.
"""
import re, pathlib, datetime, html, json

ROOT = pathlib.Path(__file__).parent
SRC = (ROOT / "index.html").read_text(encoding="utf8")
BASE = "https://sg11.in"

PAGES = {
    "design": {
        "dir": "design", "path": "/design/",
        "title": "UX Design Portfolio | Sandip Gadilohar, Senior Product Designer",
        "desc": "Senior Product Designer with 9+ years across healthcare, enterprise SaaS, fintech and aviation. Selected product work and career journey by Sandip Gadilohar.",
    },
    "meditation": {
        "dir": "mindfulness", "path": "/mindfulness/",
        "title": "Meditation, Yoga & Healing Sessions | Sandip Gadilohar",
        "desc": "Art of Living faculty Sandip Gadilohar teaches meditation and yoga, facilitates the Happiness Program and Sahaj Samadhi, and offers one-to-one alternative healing sessions.",
    },
    "passions": {
        "dir": "passion", "path": "/passion/",
        "title": "Passions: Music, Sport & Photography | Sandip Gadilohar",
        "desc": "Photography, guitar, live sound, cricket, pickleball and the gym: what fills Sandip Gadilohar's time beyond design and teaching.",
    },
}

def attr(s):  # safe for double-quoted attribute values
    return html.escape(s, quote=True)

def sub1(pattern, repl, text):
    new, n = re.subn(pattern, lambda m: repl, text, count=1, flags=re.S)
    assert n == 1, "pattern not found: " + pattern
    return new

for key, p in PAGES.items():
    t = SRC
    t = sub1(r"<title>.*?</title>", "<title>%s</title>" % html.escape(p["title"], quote=False), t)
    t = sub1(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % attr(p["desc"]), t)
    t = sub1(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s%s">' % (BASE, p["path"]), t)
    t = sub1(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % attr(p["title"]), t)
    t = sub1(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % attr(p["desc"]), t)
    t = sub1(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="%s%s">' % (BASE, p["path"]), t)
    t = sub1(r'<meta name="twitter:title" content="[^"]*">', '<meta name="twitter:title" content="%s">' % attr(p["title"]), t)
    t = sub1(r'<meta name="twitter:description" content="[^"]*">', '<meta name="twitter:description" content="%s">' % attr(p["desc"]), t)
    # show this page's section in the static HTML, hide home
    t = sub1(r'<body data-page="home">', '<body data-page="%s">' % key, t)
    t = sub1(r'<section class="page" id="p-home">', '<section class="page" id="p-home" hidden>', t)
    t = sub1(r'<section class="page" id="p-%s" hidden>' % key, '<section class="page" id="p-%s">' % key, t)
    out = ROOT / p["dir"] / "index.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(t, encoding="utf8")
    print("wrote", out.relative_to(ROOT))

# ---- one page per project: /design/<slug>/ (projects live in the #projects-data JSON in index.html)
PROJECTS = json.loads(re.search(r'<script type="application/json" id="projects-data">(.*?)</script>', SRC, re.S).group(1))
for pr in PROJECTS:
    path = "/design/%s/" % pr["slug"]
    title = "%s case study | Sandip Gadilohar" % pr["title"]
    t = SRC
    t = sub1(r"<title>.*?</title>", "<title>%s</title>" % html.escape(title, quote=False), t)
    t = sub1(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % attr(pr["summary"]), t)
    t = sub1(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s%s">' % (BASE, path), t)
    t = sub1(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % attr(title), t)
    t = sub1(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % attr(pr["summary"]), t)
    t = sub1(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="%s%s">' % (BASE, path), t)
    t = sub1(r'<meta name="twitter:title" content="[^"]*">', '<meta name="twitter:title" content="%s">' % attr(title), t)
    t = sub1(r'<meta name="twitter:description" content="[^"]*">', '<meta name="twitter:description" content="%s">' % attr(pr["summary"]), t)
    t = sub1(r'<body data-page="home">', '<body data-page="design">', t)
    t = sub1(r'<section class="page" id="p-home">', '<section class="page" id="p-home" hidden>', t)
    t = sub1(r'<section class="page" id="p-case" hidden>', '<section class="page" id="p-case">', t)
    # plain-HTML fallback (the script replaces it with the full case study)
    t = sub1(r'<div class="wrap case" id="case-root"></div>', '<div class="wrap case" id="case-root"><h1 class="xl">%s</h1><p class="lede">%s</p></div>' % (html.escape(pr["title"]), html.escape(pr["summary"])), t)
    out = ROOT / "design" / pr["slug"] / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(t, encoding="utf8")
    print("wrote", out.relative_to(ROOT))

today = datetime.date.today().isoformat()
urls = [("/", "1.0")] + [(p["path"], "0.8") for p in PAGES.values()] + [("/design/%s/" % pr["slug"], "0.6") for pr in PROJECTS]
sm = ['<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for path, prio in urls:
    sm.append("  <url><loc>%s%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>" % (BASE, path, today, prio))
sm.append("</urlset>")
(ROOT / "sitemap.xml").write_text("\n".join(sm) + "\n", encoding="utf8")
print("wrote sitemap.xml")
