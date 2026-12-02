#!/usr/bin/env python3
"""One-time migration of the WordPress blog into src/content/blog/.

Input: posts.json from the WordPress REST API
  (/wp-json/wp/v2/posts?per_page=100&page=N&_embed=wp:featuredmedia,wp:term)
Output:
  src/content/blog/<slug>.md   frontmatter + cleaned HTML body
  public/images/blog/*.webp    featured and inline images (max 1200px wide)

Usage: python3 scripts/migrate-blog.py posts.json IMAGE_CACHE_DIR
Each post keeps its WordPress URL (/<slug>/).
"""
import html
import json
import os
import re
import subprocess
import sys
import time
import urllib.parse

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'src/content/blog')
IMG_OUT = os.path.join(ROOT, 'public/images/blog')
SITE = 'https://www.askdrolsen.com'
UPLOADS = SITE + '/wp-content/uploads/'

posts = json.load(open(sys.argv[1]))
cache = sys.argv[2]
os.makedirs(OUT, exist_ok=True)
os.makedirs(IMG_OUT, exist_ok=True)
os.makedirs(cache, exist_ok=True)

# All posts are bylined to Dr. Olsen (he writes or reviews them; decided 2026-12-02).
AUTHORS = {2: 'Dr. Greg Olsen, D.C.', 3: 'Dr. Greg Olsen, D.C.'}

# Merge near-duplicate WordPress categories.
CAT_MAP = {
    'chiropractic care': 'Chiropractic', 'diet': 'Nutrition', 'dieting': 'Nutrition',
    'lose weigjt': 'Weight Loss', 'Health': 'Health Tips', 'Wellness': 'Health Tips',
    'Uncategorized': 'Health Tips', 'spring': 'Health Tips', 'allergies': 'Allergies',
    'scoliosis': 'Back Pain', 'Exercise For Back Pain': 'Back Pain', 'Neck Pain': 'Back Pain',
    "Hashimoto's": 'Thyroid', 'Leaky Gut': 'Functional Medicine', 'Cellular Detox': 'Functional Medicine',
    'Pain Relief': 'Chronic Pain', 'Neuropathy': 'Chronic Pain',
}

# Old URLs that change on the new site.
LINK_MAP = {
    '/integrative-health/': '/functional-medicine/',
    '/book-appointment/': '/contact-us/',
    '/acupressure/': '/chiropractor/',
    '/massage-therapy/': '/chiropractor/',
    '/personal-and-auto-accident-chiropractor/': '/chiropractor/',
    '/about/': '/our-approach/',
}

seen_images = {}


def fetch(url: str) -> str | None:
    """Download an image once into the cache; return the local path."""
    name = urllib.parse.unquote(url.replace(UPLOADS, '')).replace('/', '_')
    path = os.path.join(cache, name)
    if not os.path.exists(path) or os.path.getsize(path) == 0:
        r = subprocess.run(['curl', '-sS', '-f', '-o', path, url])
        time.sleep(0.5)
        if r.returncode != 0:
            return None
    return path


def to_webp(url: str) -> tuple[str, int, int] | None:
    """Convert an uploads image to public/images/blog/<name>.webp."""
    if url in seen_images:
        return seen_images[url]
    url = re.sub(r'-\d+x\d+(\.\w+)$', r'\1', url)  # prefer the full-size original
    src = fetch(url)
    if not src:
        return None
    base = os.path.splitext(os.path.basename(urllib.parse.unquote(url)))[0]
    base = re.sub(r'[^a-zA-Z0-9-]+', '-', base).strip('-').lower()
    dst = os.path.join(IMG_OUT, base + '.webp')
    try:
        im = Image.open(src)
        im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
        if im.width > 1200:
            im.thumbnail((1200, round(1200 * im.height / im.width)))
        im.save(dst, 'WEBP', quality=80, method=6)
    except Exception as e:  # noqa: BLE001
        print('  image failed', url, e)
        return None
    res = (f'/images/blog/{base}.webp', im.width, im.height)
    seen_images[url] = res
    return res


def clean(body: str, featured_url: str | None) -> str:
    body = re.sub(r'<script.*?</script>', '', body, flags=re.S)
    # Vimeo shortcode embeds -> plain responsive iframe
    body = re.sub(r'<div class="su-vimeo[^"]*">\s*(<iframe[^>]*>\s*</iframe>)\s*</div>', r'<div class="video">\1</div>', body, flags=re.S)
    body = re.sub(r'</?span[^>]*>', '', body)
    body = re.sub(r'<(/?)b>', r'<\1strong>', body)
    body = re.sub(r'<(/?)i>', r'<\1em>', body)
    body = re.sub(r'<(/?)h1([^>]*)>', r'<\1h2\2>', body)
    body = re.sub(r'\s(style|class|srcset|sizes|loading|decoding|id|data-[a-z-]+)="[^"]*"', '', body)
    body = re.sub(r'<p>(\s|&nbsp;|<br\s*/?>)*</p>', '', body)
    body = re.sub(r'<div>\s*</div>', '', body)

    def img(m):
        tag = m.group(0)
        src = re.search(r'src="([^"]+)"', tag)
        alt = re.search(r'alt="([^"]*)"', tag)
        if not src or not src.group(1).startswith(UPLOADS):
            return tag
        res = to_webp(src.group(1))
        if not res:
            return ''
        path, w, h = res
        a = html.escape(html.unescape(alt.group(1)) if alt else '', quote=True)
        return f'<img src="{path}" alt="{a}" width="{w}" height="{h}" loading="lazy" />'

    body = re.sub(r'<img[^>]*>', img, body)
    # Drop a first image that repeats the featured image.
    if featured_url:
        feat = to_webp(featured_url)
        if feat:
            body = re.sub(r'^\s*<p>\s*<img src="' + re.escape(feat[0]) + r'"[^>]*>\s*</p>', '', body, count=1)
    body = re.sub(r'<iframe([^>]*)>', lambda m: '<iframe' + m.group(1) + (' loading="lazy"' if 'loading=' not in m.group(1) else '') + '>', body)
    body = body.replace('<div><iframe', '<div class="video"><iframe').replace('src="//player.vimeo.com', 'src="https://player.vimeo.com')

    def link(m):
        href = m.group(1)
        if href.startswith(SITE):
            path = href[len(SITE):] or '/'
            if path.startswith('/wp-content/'):
                return m.group(0)
            path = LINK_MAP.get(path, path)
            return f'href="{path}"'
        return m.group(0)

    body = re.sub(r'href="([^"]+)"', link, body)
    # Each top-level block on its own line, separated by blank lines (Markdown-safe).
    body = re.sub(r'\n{2,}', '\n', body).strip()
    body = re.sub(r'(</(p|h2|h3|ul|ol|div|blockquote)>)\s*', r'\1\n\n', body)
    return body.strip() + '\n'


def yaml_str(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


for p in posts:
    slug = p['slug']
    title = html.unescape(re.sub(r'<[^>]+>', '', p['title']['rendered'])).strip()
    emb = p.get('_embedded', {})
    media = (emb.get('wp:featuredmedia') or [{}])[0]
    featured_url = media.get('source_url')
    featured_alt = html.unescape(media.get('alt_text') or '') or title
    cats = []
    for group in emb.get('wp:term', []):
        for t in group:
            if t['taxonomy'] == 'category':
                c = CAT_MAP.get(html.unescape(t['name']), html.unescape(t['name']))
                if c not in cats:
                    cats.append(c)
    desc = (p.get('yoast_head_json') or {}).get('description') or ''
    if not desc:
        ex = html.unescape(re.sub(r'<[^>]+>', '', p['excerpt']['rendered'])).replace('[…]', '').replace('[&hellip;]', '')
        ex = re.sub(r'\s+', ' ', ex).strip()
        desc = ex if len(ex) <= 158 else ex[:155].rsplit(' ', 1)[0] + '…'
    body = clean(p['content']['rendered'], featured_url)
    body = re.sub(r'\stitle=""', ' title="' + html.escape('Video: ' + title, quote=True) + '"', body)
    feat = to_webp(featured_url) if featured_url else None
    fm = [
        '---',
        f'title: {yaml_str(title)}',
        f'description: {yaml_str(desc)}',
        f'date: {p["date"][:10]}',
        f'updated: {p["modified"][:10]}',
        f'author: {yaml_str(AUTHORS.get(p["author"], "OC Integrative Health"))}',
        f'categories: {json.dumps(cats, ensure_ascii=False)}',
    ]
    if feat:
        fm += [f'image: {yaml_str(feat[0])}', f'imageAlt: {yaml_str(featured_alt)}', f'imageWidth: {feat[1]}', f'imageHeight: {feat[2]}']
    fm += [f'wpId: {p["id"]}', '---', '']
    open(os.path.join(OUT, slug + '.md'), 'w').write('\n'.join(fm) + body)
    print(slug)
