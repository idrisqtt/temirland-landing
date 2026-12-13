"""Check sitemap pages locally or on production; save actual technical evidence."""
import argparse
import concurrent.futures
import datetime
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
DOMAIN = 'https://www.truebusiness.online'


class Document(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.h1 = 0
        self.canonicals = []
        self.links = []
        self.schemas = []
        self.noindex = False
        self.capture = False
        self.buffer = ''
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'h1':
            self.h1 += 1
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonicals.append(attrs.get('href'))
        if tag == 'meta' and attrs.get('name', '').lower() in ('robots', 'googlebot'):
            self.noindex |= 'noindex' in attrs.get('content', '').lower()
        if tag == 'a':
            self.links.append(attrs.get('href', ''))
        if tag in ('img', 'script'):
            self.links.append(attrs.get('src', ''))
        if tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.capture = True
            self.buffer = ''

    def handle_data(self, data):
        if self.capture:
            self.buffer += data

    def handle_endtag(self, tag):
        if tag == 'script' and self.capture:
            self.capture = False
            self.schemas.append(json.loads(self.buffer))


class Redirects(urllib.request.HTTPRedirectHandler):
    http_error_308 = urllib.request.HTTPRedirectHandler.http_error_301

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return super().redirect_request(req, fp, 301 if code == 308 else code, msg, headers, newurl)


def fetch(url):
    opener = urllib.request.build_opener(Redirects())
    try:
        with opener.open(urllib.request.Request(url, headers={'User-Agent': 'truebusiness-site-check/1.0'}), timeout=30) as response:
            return response.status, response.url, response.read(), dict(response.headers)
    except urllib.error.HTTPError as error:
        return error.code, error.url, error.read(), dict(error.headers)


def check(url, live):
    slug = url.removeprefix(DOMAIN).strip('/')
    file = DIST / (slug + '.html' if slug else 'index.html')
    local = file.read_bytes()
    status, final, body, headers = fetch(url) if live else (200, url, local, {})
    doc = Document(body.decode('utf-8'))
    problems = []
    if status != 200 or final != url:
        problems.append('Unexpected status or redirect')
    if doc.h1 != 1 or doc.canonicals != [url]:
        problems.append('Invalid h1 count or canonical')
    if doc.noindex or 'noindex' in headers.get('X-Robots-Tag', '').lower():
        problems.append('noindex')
    if not doc.schemas:
        problems.append('Missing structured data')
    for href in doc.links:
        clean = href.split('#')[0].split('?')[0]
        if not clean or ':' in clean:
            continue
        target = DIST / clean.lstrip('/')
        if not target.exists() and not target.with_suffix('.html').exists():
            problems.append('Missing internal target: ' + href)
    if slug.startswith('truby-'):
        if not any(item.get('@type') == 'BreadcrumbList' for schema in doc.schemas for item in schema.get('@graph', [])):
            problems.append('Missing breadcrumbs')
        if 'октябрь 2026' not in body.decode('utf-8'):
            problems.append('Missing price date')
    if live and hashlib.sha256(local).digest() != hashlib.sha256(body).digest():
        problems.append('Published HTML differs from local build')
    return {'url': url, 'status': status, 'errors': problems}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--live', action='store_true')
    parser.add_argument('--output', type=Path)
    args = parser.parse_args()
    urls = [node.text for node in ET.parse(DIST / 'sitemap.xml').getroot().iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        pages = list(pool.map(lambda url: check(url, args.live), urls))
    extra = []
    if args.live:
        for route in ('/robots.txt', '/sitemap.xml', '/seo.css?v=20261213-1', '/files/price-october-2026.doc'):
            status, _, _, _ = fetch(DOMAIN + route)
            extra.append({'url': DOMAIN + route, 'status': status, 'passed': status == 200})
        for url in ('http://www.truebusiness.online/', 'https://truebusiness.online/'):
            status, final, _, _ = fetch(url)
            extra.append({'url': url, 'final_url': final, 'status': status, 'passed': status == 200 and final == DOMAIN + '/'})
        status, _, _, _ = fetch(DOMAIN + '/does-not-exist-seo-check')
        extra.append({'url': DOMAIN + '/does-not-exist-seo-check', 'status': status, 'passed': status == 404})
    passed = all(not page['errors'] for page in pages) and all(item['passed'] for item in extra)
    report = {'checked_at': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'mode': 'production' if args.live else 'local', 'passed': passed, 'pages': pages, 'additional': extra}
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(report, ensure_ascii=False, indent=2))
    raise SystemExit(0 if passed else 1)


if __name__ == '__main__':
    main()
