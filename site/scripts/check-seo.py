"""Check the static output in CI using only the Python standard library."""
import json
import os
import struct
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin
from xml.etree import ElementTree

dist = Path("dist")
base = os.getenv("SITE_BASE", "/blog").strip("/")
root = "https://injaee.github.io/" + (base + "/" if base else "")


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.meta = {}
        self.links = {}
        self.json = []
        self.title = ""
        self.h1 = 0
        self.field = None
        self.feed(path.read_text(encoding="utf8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta":
            self.meta[attrs.get("property", attrs.get("name"))] = attrs.get("content")
        elif tag == "link":
            self.links[attrs.get("rel")] = attrs.get("href")
        elif tag == "script" and attrs.get("type") == "application/ld+json":
            self.field = "json"
        elif tag == "title":
            self.field = "title"
        elif tag == "h1":
            self.h1 += 1

    def handle_data(self, data):
        if self.field == "json":
            self.json.append(json.loads(data))
        elif self.field == "title":
            self.title += data

    def handle_endtag(self, tag):
        if tag in ("script", "title"):
            self.field = None


sitemap = ElementTree.parse(dist / "sitemap.xml")
locations = [node.text for node in sitemap.findall(".//{*}loc")]
assert len(locations) == len(set(locations)), "Duplicate sitemap entries"
feed = ElementTree.parse(dist / "rss.xml")
assert feed.findtext("channel/link") == root
indexed, posts = set(), set()
for path in dist.rglob("*.html"):
    doc = Document(path)
    relative = path.relative_to(dist).as_posix()
    if "noindex" in doc.meta.get("robots", ""):
        assert relative in {"index.html", "404.html", "about/index.html", "articles/index.html", "tags/index.html"}, path
        continue
    assert path.name == "index.html" and doc.h1 == 1, path
    url = doc.links["canonical"]
    assert unquote(url) == root + relative.removesuffix("index.html"), path
    assert doc.title and doc.meta["description"], path
    assert doc.meta["og:url"] == url, path
    assert doc.links["alternate"] == root + "rss.xml", path
    assert doc.meta["og:image"] == doc.meta["twitter:image"] == urljoin(url, "og.png"), path
    image = path.with_name("og.png").read_bytes()
    assert image.startswith(b"\x89PNG") and struct.unpack(">II", image[16:24]) == (1200, 630), path
    graph = doc.json[0]["@graph"]
    page = next(obj for obj in graph if obj.get("@id") == url + "#page")
    assert page["url"] == url and page["description"] == doc.meta["description"], path
    if relative.startswith("posts/"):
        assert page["@type"] == "BlogPosting" and page["datePublished"], path
        assert page["author"]["url"] == root + "resume/", path
        posts.add(url)
    indexed.add(url)

assert root + "resume/" in indexed
assert indexed == set(locations), indexed.symmetric_difference(locations)
assert posts == {node.text for node in feed.findall("channel/item/link")}
assert root + "articles/" not in indexed or posts
print(f"SEO checks passed for {len(indexed)} indexed pages and {len(posts)} posts.")
