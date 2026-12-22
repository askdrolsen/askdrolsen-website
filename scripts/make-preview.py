#!/usr/bin/env python3
"""Package the built site (dist/) for a private claude.ai preview link.

The preview host serves files from a sub-path and does not serve folder
index pages, so root-relative links like href="/our-approach/" are rewritten
to relative file links like href="../our-approach/index.html". Links to pages
that are not built yet point at the site's 404 page. Every page also gets a small
"All preview pages" link back to the preview's list of pages (preview only; the
real site never has it), so pages without a menu, like the ad landing page, are
not a dead end.

Usage:  npm run build && python3 scripts/make-preview.py OUT_DIR
Writes OUT_DIR/site/... (the rewritten site).
"""
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
out = os.path.abspath(sys.argv[1])
site = os.path.join(out, 'site')
shutil.rmtree(site, ignore_errors=True)
shutil.copytree(DIST, site)

existing = set()
for dp, _, fns in os.walk(site):
    for fn in fns:
        existing.add(os.path.relpath(os.path.join(dp, fn), site).replace(os.sep, '/'))


def target(path: str) -> str:
    """Map a root-relative URL path to a file inside site/."""
    path = path.split('#')[0].split('?')[0].lstrip('/')
    if path == '' or path.endswith('/'):
        path += 'index.html'
    if path not in existing and path + '/index.html' in existing:
        path += '/index.html'
    return path if path in existing else '404.html'


ATTR = re.compile(r'(\s(?:href|src|data-src)=)(["\'])/(?!/)([^"\']*)\2')
CSSURL = re.compile(r'url\((["\']?)/(?!/)([^)"\']*)\1\)')

for rel in existing:
    p = os.path.join(site, rel)
    depth = rel.count('/')
    prefix = '../' * depth
    if rel.endswith('.html'):
        s = open(p, encoding='utf-8').read()

        def fix(m):
            raw = m.group(3)
            frag = '#' + raw.split('#', 1)[1] if '#' in raw else ''
            return f'{m.group(1)}{m.group(2)}{prefix}{target(raw)}{frag}{m.group(2)}'

        s = ATTR.sub(fix, s)
        back = (f'<a class="pv-back" href="{prefix}../index.html">&larr; All preview pages</a>'
                '<style>.pv-back{position:fixed;left:12px;bottom:12px;z-index:200;padding:8px 14px;border-radius:999px;'
                'background:rgba(19,48,85,.92);color:#fff!important;font:600 13px/1.2 system-ui,sans-serif;text-decoration:none;'
                'box-shadow:0 4px 14px rgba(0,0,0,.2)}@media(max-width:1099px){.pv-back{bottom:84px}}</style>')
        s = s.replace('</body>', back + '</body>', 1)
        s = CSSURL.sub(lambda m: f'url({m.group(1)}{prefix}{m.group(2)}{m.group(1)})', s)
        open(p, 'w', encoding='utf-8').write(s)
    elif rel.endswith('.css'):
        s = open(p, encoding='utf-8').read()
        s = CSSURL.sub(lambda m: f'url({m.group(1)}{prefix}{m.group(2)}{m.group(1)})', s)
        open(p, 'w', encoding='utf-8').write(s)

# The preview's front page (scripts/preview/index.html) lists every page that isn't in the menus, with a preview and a
# test-site link. Stop here if a page is missing from it or a link points nowhere, so the list stays current.
front = open(os.path.join(ROOT, 'scripts', 'preview', 'index.html'), encoding='utf-8').read()
PREVIEW_ONLY = {'concepts/b/index.html', 'concepts/b2/index.html', 'concepts/c/index.html'}   # old pages kept in the published preview
UNLISTED = {'form-test/index.html'}
listed = set(re.findall(r'href="site/([^"#]+)"', front))
live = {u + 'index.html' for u in re.findall(r'href="https://askdrolsen-website\.pages\.dev/([^"#]*)"', front)}
hidden = {r for r in existing if re.match(r'(concepts|lp|thank-you|form-test)/', r) and r.endswith('.html')} - UNLISTED
problems = ([f'front page: no preview link to {r}' for r in sorted(hidden - listed)] + [f'front page: no test-site link to {r}' for r in sorted(hidden - live)]
            + [f'front page: broken link to {r}' for r in sorted((listed | live) - existing - PREVIEW_ONLY)])
if problems:
    sys.exit('\n'.join(problems) + '\nUpdate scripts/preview/index.html.')

print('\n'.join(sorted(existing)))
