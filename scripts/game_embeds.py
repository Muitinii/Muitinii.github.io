import html
import json
import os
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen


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


def import_screenshots(game_id, page):
    gallery = ScreenshotList()
    gallery.feed(page)
    paths = []
    formats = {"image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif"}
    for index, url in enumerate(gallery.urls, start=1):
        request = Request(url, headers={"User-Agent": "JustinTamPortfolio/1.0"})
        try:
            with urlopen(request, timeout=15) as response:
                extension = formats.get(response.headers.get_content_type())
                data = response.read(24 * 1024 * 1024 + 1)
            if not extension or not data or len(data) > 24 * 1024 * 1024:
                raise ValueError("Unsupported or oversized image")
        except (OSError, ValueError) as error:
            print(f"::warning::Could not import {game_id} screenshot {index} ({error}).")
            continue
        path = Path("assets/games") / game_id / f"screen-{index}.{extension}"
        target = Path("public") / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        paths.append(path.as_posix())
        print(f"Saved {path} from {url}")
    print(f"::notice::Imported {len(paths)} of {len(gallery.urls)} {game_id} screenshots.")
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
    request = Request(f"https://muitini.itch.io/{slug}", headers={"User-Agent": "JustinTamPortfolio/1.0"})
    try:
        with urlopen(request, timeout=12) as response:
            return response.read(2_000_000).decode("utf-8", errors="replace")
    except OSError as error:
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
            content = re.sub(rf"{field}: '[a-zA-Z0-9_-]*'", f"{field}: '{match[1]}'", content)
        else:
            print(f"::warning::No supported embed on {game_id}. Keeping the existing link.")
    return content


def main():
    file = Path("public/content.js")
    content = file.read_text()
    players = os.environ.get("GITHUB_EVENT_NAME") == "workflow_dispatch"
    for game_id, slug in [("chroma", "chroma"), ("tlwlb", "the-light-we-leave-behind")]:
        page = fetch(slug)
        content = refresh(content, game_id, page, players)
        screenshots = import_screenshots(game_id, page)
        if screenshots:
            content += f"\ngames.find(game => game.id === '{game_id}').screenshots = {json.dumps(screenshots)};\n"
    file.write_text(content)


if __name__ == "__main__":
    main()
