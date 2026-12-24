import html
import json
import os
import re
import time
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener


def check_source(url):
    parsed = urlsplit(url)
    if parsed.scheme != "https" or parsed.netloc not in {
        "muitini.itch.io", "img.itch.zone", "muitinii.github.io"
    }:
        raise ValueError("Unexpected gallery source")


class GalleryRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        check_source(newurl)
        return super().redirect_request(req, fp, code, msg, headers, newurl)


urlopen = build_opener(GalleryRedirect).open


class GameDescription(HTMLParser):
    headings = {"h1", "h2", "h3", "h4", "h5", "h6"}
    blocks = headings | {"div", "li", "p"}

    def __init__(self):
        super().__init__()
        self.depth = 0
        self.line = []
        self.lines = []
        self.heading = False

    def handle_starttag(self, tag, attrs):
        classes = (dict(attrs).get("class") or "").split()
        if tag == "div" and (self.depth or "formatted_description" in classes):
            self.depth += 1
        if not self.depth:
            return
        if tag in self.blocks or tag in {"br", "hr"}:
            self.flush()
            self.heading = tag in self.headings

    def handle_endtag(self, tag):
        if not self.depth:
            return
        if tag in self.blocks:
            self.flush()
        if tag == "div":
            self.depth -= 1

    def handle_data(self, text):
        if self.depth and self.cdata_elem not in ("script", "style"):
            self.line.append(text)

    def flush(self):
        text = " ".join("".join(self.line).split())
        if text:
            self.lines.append((self.heading, text))
        self.line.clear()
        self.heading = False


class ScreenshotList(HTMLParser):
    def __init__(self):
        super().__init__()
        self.depth = 0
        self.link = ""
        self.lightbox = False
        self.urls = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = (attrs.get("class") or "").split()
        if tag == "div" and (self.depth or "screenshot_list" in classes):
            self.depth += 1
        if tag == "a":
            self.link = attrs.get("href") or ""
            self.lightbox = "data-image_lightbox" in attrs or "data-screenshot_id" in attrs
        if tag != "img":
            return
        if not (self.depth or self.lightbox or "screenshot" in classes or "data-screenshot_id" in attrs):
            return
        for source in (self.link, attrs.get("data-src"), attrs.get("src")):
            if not source:
                continue
            url = urlsplit(source)
            if url.scheme == "https" and url.netloc == "img.itch.zone" and not url.query:
                if source not in self.urls:
                    self.urls.append(source)
                break

    def handle_endtag(self, tag):
        if tag == "div" and self.depth:
            self.depth -= 1
        if tag == "a":
            self.link = ""
            self.lightbox = False


def download(url, limit):
    check_source(url)
    request = Request(url, headers={"User-Agent": "JustinTamPortfolio/1.0"})
    for attempt in range(3):
        try:
            with urlopen(request, timeout=15) as response:
                data = response.read(limit + 1)
                if not data or len(data) > limit:
                    raise ValueError("Empty or oversized response")
                return data, response.headers.get_content_type()
        except OSError as error:
            if attempt == 2:
                raise
            wait = 4 * (attempt + 1)
            if isinstance(error, HTTPError):
                if error.code not in {408, 429, 500, 502, 503, 504}:
                    raise
                retry = error.headers.get("Retry-After", "")
                if retry.isdigit():
                    wait = max(wait, int(retry))
                if wait > 60:
                    raise
            time.sleep(wait)


def published_gallery(game_id):
    if os.environ.get("GITHUB_ACTIONS") != "true":
        return []
    site = "https://muitinii.github.io/"
    try:
        data, _ = download(site + "content.js", 2_000_000)
        prefix = f"games.find(game => game.id === '{game_id}').screenshots = "
        line = next((s for s in data.decode().splitlines() if s.startswith(prefix)), "")
        if not line:
            return []
        paths = json.loads(line[len(prefix):].removesuffix(";"))
        pattern = rf"assets/games/{game_id}/(?:screen|saved)-\d+\.(png|jpg|webp|gif)"
        if isinstance(paths, list) and all(isinstance(p, str) and re.fullmatch(pattern, p) for p in paths):
            return [site + path for path in paths]
    except (OSError, ValueError) as error:
        print(f"::warning::Could not read the published gallery for {game_id} ({error}).")
    return []


def save_images(game_id, urls, prefix="screen"):
    paths = []
    formats = {
        "image/png": ("png", b"\x89PNG\r\n\x1a\n"),
        "image/jpeg": ("jpg", b"\xff\xd8\xff"),
        "image/webp": ("webp", b"RIFF"),
        "image/gif": ("gif", (b"GIF87a", b"GIF89a")),
    }
    for index, url in enumerate(urls, start=1):
        try:
            data, kind = download(url, 24 * 1024 * 1024)
            if kind not in formats:
                raise ValueError("Unsupported image format")
            extension, signature = formats[kind]
            if not data.startswith(signature) or (extension == "webp" and data[8:12] != b"WEBP"):
                raise ValueError("Screenshot does not match its image format")
        except (OSError, ValueError) as error:
            print(f"::warning::Could not import {game_id} screenshot {index} ({error}).")
            continue
        path = Path("assets/games") / game_id / f"{prefix}-{index}.{extension}"
        target = Path("public") / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        paths.append(path.as_posix())
    return paths


def import_screenshots(game_id, page):
    gallery = ScreenshotList()
    gallery.feed(page)
    paths = save_images(game_id, gallery.urls)
    print(f"::notice::Imported {len(paths)} of {len(gallery.urls)} {game_id} screenshots.")
    if not paths or len(paths) < len(gallery.urls):
        previous = published_gallery(game_id)
        if previous:
            restored = save_images(game_id, previous, "saved")
            print(f"::notice::Recovered {len(restored)} published {game_id} screenshots.")
            if len(restored) > len(paths):
                return restored
    return paths


def read_guide(page):
    parser = GameDescription()
    parser.feed(page)
    sections = []
    title = "About the game"
    for heading, text in parser.lines:
        label = text.strip(" :!?-").lower()
        if re.fullmatch(r"[^a-z]*(how to play|instructions|controls|how to play & controls)[^a-z]*", label):
            title = "How to play"
        elif label in {"about", "about the game", "description", "game description"}:
            title = "About the game"
        elif heading:
            title = text
        else:
            if not sections or title != sections[-1]["title"]:
                sections.append({"title": title, "paragraphs": []})
            sections[-1]["paragraphs"].append(text)
    return sections


def fetch(slug):
    try:
        data, _ = download(f"https://muitini.itch.io/{slug}", 2_000_000)
        return data.decode("utf-8", errors="replace")
    except (OSError, ValueError) as error:
        print(f"::warning::Could not refresh {slug} ({error}). Using the saved copy.")
        return ""


def refresh(content, game_id, page, refresh_player):
    if not page:
        return content
    sections = read_guide(page)
    if sections:
        encoded = json.dumps(sections).replace("<", r"\u003c")
        content += f"\napplyGuide('{game_id}', {encoded});\n"
        print(f"::notice::Imported {game_id} game description.")
    else:
        print(f"::warning::No description found on {game_id}. Using the saved text.")

    if refresh_player:
        source = html.unescape(html.unescape(page)).replace("\\/", "/")
        if game_id == "chroma":
            field = "itchUpload"
            pattern = r"(?:itch\.zone/html/|itch\.io/embed-upload/|itch\.zone/game/)([0-9]+)"
        else:
            field = "youtube"
            pattern = r"(?:youtu\.be/|youtube(?:-nocookie)?\.com/(?:embed/|watch\?v=|shorts/))([a-zA-Z0-9_-]{11})"
        match = re.search(pattern, source, flags=re.IGNORECASE)
        if match:
            content += f"\ngames.find(game => game.id === '{game_id}').{field} = '{match[1]}';\n"
        else:
            print(f"::warning::No supported embed on {game_id}. Keeping the existing link.")
    return content


def main():
    file = Path("public/content.js")
    content = file.read_text()
    players = os.environ.get("GITHUB_EVENT_NAME") == "workflow_dispatch"
    for game_id, slug in [("tlwlb", "the-light-we-leave-behind"), ("chroma", "chroma")]:
        page = fetch(slug)
        content = refresh(content, game_id, page, players)
        screenshots = import_screenshots(game_id, page)
        if screenshots:
            content += f"\ngames.find(game => game.id === '{game_id}').screenshots = {json.dumps(screenshots)};\n"
    file.write_text(content)


if __name__ == "__main__":
    main()
