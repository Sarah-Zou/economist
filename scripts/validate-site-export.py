"""Check actual exported links, assets, landmarks and crawler access before publishing."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
import sys
import xml.etree.ElementTree as ET

ROOT = Path('out').resolve()
ORIGIN = 'https://sarahzou.com'
# Existing noindex aliases render a client redirect or Next redirect fallback.
REDIRECT_ROUTES = {
    '/consulting/entry-offer', '/consulting/entry-offer/form', '/entry-offer/form',
    '/thanks/entry-offer', '/thanks/pricing-strategy-session', '/newsletter/page/2',
}


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids, self.refs, self.mains, self.headings, self.redirect = set(), [], 0, 0, False
        self.feed(path.read_text(encoding='utf-8'))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        self.mains += tag == 'main'
        self.headings += tag == 'h1'
        if tag == 'meta' and attrs.get('http-equiv', '').lower() == 'refresh':
            self.redirect = True
        for key in ('href', 'src'):
            if attrs.get(key):
                self.refs.append(attrs[key])


def target(urlpath):
    path = ROOT / unquote(urlpath).lstrip('/')
    for candidate in (path, Path(str(path) + '.html'), path / 'index.html'):
        if candidate.is_file() and candidate.resolve().is_relative_to(ROOT):
            return candidate.resolve()
    return None


pages = {p.resolve(): Page(p) for p in ROOT.rglob('*.html')}
errors = set()
if not pages:
    errors.add('No exported HTML found; run npm run build first')
for path, page in pages.items():
    relative = path.relative_to(ROOT).as_posix()
    route = '/' if relative == 'index.html' else '/' + relative.removesuffix('.html')
    if route not in REDIRECT_ROUTES and not page.redirect and (page.mains != 1 or page.headings != 1):
        errors.add(f'{route}: expected one main and H1, got {page.mains}/{page.headings}')
    for ref in page.refs:
        url = urlsplit(urljoin(ORIGIN + route, ref))
        if url.scheme not in ('http', 'https') or url.hostname not in ('sarahzou.com', 'www.sarahzou.com'):
            continue
        destination = target(url.path)
        if not destination:
            errors.add(f'{route}: missing target {ref}')
        elif url.fragment and destination in pages and unquote(url.fragment) not in pages[destination].ids:
            errors.add(f'{route}: missing fragment {ref}')

robots = (ROOT / 'robots.txt').read_text(encoding='utf-8')
if any(line.lower().startswith('disallow:') and '/_next' in line for line in robots.splitlines()):
    errors.add('robots.txt blocks Next.js rendering assets')

ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
count = 0
for sitemap in ROOT.glob('*sitemap*.xml'):
    for loc in ET.parse(sitemap).findall('.//s:url/s:loc', ns):
        count += 1
        if not target(urlsplit(loc.text).path):
            errors.add(f'{sitemap.name}: missing exported page {loc.text}')

for error in sorted(errors):
    print(error, file=sys.stderr)
print(f'Checked {len(pages)} HTML pages and {count} sitemap entries; {len(errors)} failures.')
sys.exit(bool(errors))
