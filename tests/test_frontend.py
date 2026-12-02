from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit
import re

ROOT = Path(__file__).resolve().parents[1] / "frontend"


class Page(HTMLParser):
    def __init__(self, filename):
        super().__init__()
        self.ids = set()
        self.refs = []
        self.html = {}
        self.h1 = 0
        self.preloads = []
        self.feed(filename.read_text(encoding="utf-8-sig"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "html":
            self.html = attrs
        if tag == "h1":
            self.h1 += 1
        if attrs.get("id"):
            assert attrs["id"] not in self.ids
            self.ids.add(attrs["id"])
        self.refs.extend(attrs[key] for key in ("href", "src") if attrs.get(key))
        if attrs.get("srcset"):
            self.refs.extend(part.strip().split()[0] for part in attrs["srcset"].split(","))
        if attrs.get("as") == "font":
            self.preloads.append(attrs["href"])
            assert "crossorigin" in attrs


def asset_urls(file):
    return re.findall(r"""url\(\s*['"]?([^'"\s)]+)""", file.read_text(encoding="utf-8-sig"))


def test_all_local_references_exist():
    pages = {path: Page(path) for path in ROOT.rglob("*.html")}
    for path in [*pages, *ROOT.rglob("*.css")]:
        refs = (pages[path].refs if path in pages else []) + asset_urls(path)
        for reference in refs:
            url = urlsplit(reference)
            if url.scheme or url.netloc:
                continue
            target = (path.parent / unquote(url.path)).resolve() if url.path else path
            assert target.is_relative_to(ROOT) and target.is_file(), (path, reference)
            if url.fragment and target in pages:
                assert unquote(url.fragment) in pages[target].ids, (path, reference)


def test_local_font_budget_and_public_markup():
    weights = [path for path in (ROOT / "assets" / "fonts").glob("*.woff2")]
    assert len(weights) == 6
    assert sum(path.stat().st_size for path in weights) <= 160_000
    assert all(path.read_bytes().startswith(b"wOF2") for path in weights)
    for file in ROOT.rglob("*.html"):
        page = Page(file)
        assert page.h1 == 1 and page.html["lang"] == "pt-BR"
        assert len(page.preloads) <= 2
    for file in [*ROOT.rglob("*.html"), *ROOT.rglob("*.css"), *ROOT.rglob("*.js")]:
        text = file.read_text(encoding="utf-8-sig")
        assert not re.search(r"fonts\.googleapis\.com|fonts\.gstatic\.com|\.innerHTML\b|\u00ae", text)
        assert "\ufffd" not in text


def test_contact_link_uses_requested_number_and_message():
    page = Page(ROOT / "index.html")
    urls = [urlsplit(ref) for ref in page.refs if ref.startswith("https://wa.me/")]
    assert urls and all(url.path == "/5579996537441" for url in urls)
    expected = "Olá! Tenho interesse nas peças da LS Multimarcas e gostaria de mais informações."
    assert any(parse_qs(url.query).get("text") == [expected] for url in urls)


def test_scroll_motion_uses_one_frame_queue():
    count = sum(path.read_text(encoding="utf-8-sig").count("requestAnimationFrame(") for path in ROOT.rglob("*.js"))
    assert count == 1
