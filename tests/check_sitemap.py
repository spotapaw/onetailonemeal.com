#!/usr/bin/env python3
"""Check sitemap.xml covers every indexable HTML page with a canonical link.

Standard library only. Run: python3 tests/check_sitemap.py
Exit 0 + "sitemap OK (N urls)" when fine; exit 1 with the problem otherwise.
"""
import os
import re
import sys
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://onetailonemeal.com"
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"

# Folders whose .html files are not public site pages to sitemap.
SKIP_DIRS = {".git", "review", "tool", "adopt", "apaw", "android", "ios"}

CANON_RE = re.compile(
    r'<link\b[^>]*\brel=["\']canonical["\'][^>]*>',
    re.IGNORECASE,
)
HREF_RE = re.compile(r'\bhref=["\']([^"\']+)["\']', re.IGNORECASE)


def read_text(path):
    with open(path, "r", encoding="utf-8") as f:
        return f.read()


def sitemap_urls():
    tree = ET.parse(os.path.join(ROOT, "sitemap.xml"))
    urls = []
    for url in tree.getroot().findall(NS + "url"):
        loc = url.find(NS + "loc")
        if loc is not None and loc.text:
            urls.append(loc.text.strip())
    return urls


def html_files():
    out = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        # prune skipped folders
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        if ".git" in dirpath.split(os.sep):
            continue
        for name in filenames:
            if name.endswith(".html"):
                out.append(os.path.join(dirpath, name))
    return out


def canonical_url(text):
    """Return the canonical href from an HTML page, or None."""
    m = CANON_RE.search(text)
    if not m:
        return None
    tag = m.group(0)
    hm = HREF_RE.search(tag)
    if not hm:
        return None
    return hm.group(1).strip()


def url_to_path(url):
    """Map a sitemap URL to the expected repo file path."""
    if not url.startswith(BASE):
        return None
    tail = url[len(BASE):]  # everything after the base domain
    # strip query/hash
    for sep in ("#", "?"):
        if sep in tail:
            tail = tail.split(sep, 1)[0]
    if tail in ("", "/"):
        return os.path.join(ROOT, "index.html")
    if not tail.startswith("/"):
        tail = "/" + tail
    local = tail[1:]  # drop leading slash
    if local.endswith("/"):
        local = local + "index.html"
    elif not local.endswith(".html"):
        # e.g. /fund -> fund/index.html
        local = local + "/index.html"
    return os.path.join(ROOT, local.replace("/", os.sep))


def main():
    sm = sitemap_urls()
    sm_set = set(sm)

    # 1. sitemap URLs must point at real files
    missing_files = []
    for url in sm:
        p = url_to_path(url)
        if p is None or not os.path.isfile(p):
            missing_files.append(url)
    if missing_files:
        print("Sitemap lists URLs with no matching page file:")
        for u in sorted(missing_files):
            print("  " + u)
        return 1

    # 2. every indexable .html with a canonical must be in the sitemap
    not_in_sitemap = []
    for path in html_files():
        text = read_text(path)
        if "noindex" in text.lower():
            continue
        cu = canonical_url(text)
        if not cu:
            continue
        if cu not in sm_set:
            not_in_sitemap.append(cu)
    if not_in_sitemap:
        print("Canonical URLs missing from sitemap.xml:")
        for u in sorted(set(not_in_sitemap)):
            print("  " + u)
        return 1

    print("sitemap OK ({} urls)".format(len(sm)))
    return 0


if __name__ == "__main__":
    sys.exit(main())