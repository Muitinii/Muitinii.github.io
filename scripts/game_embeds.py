import html
import json
import os
import re
from html.parser import HTMLParser
from pathlib import Path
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
        content = refresh(content, game_id, fetch(slug), players)
    file.write_text(content)


if __name__ == "__main__":
    main()
