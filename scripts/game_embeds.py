import html
import re
from pathlib import Path
from urllib.request import Request, urlopen


def embed_id(slug, pattern):
    request = Request(f"https://muitini.itch.io/{slug}", headers={"User-Agent": "JustinTamPortfolio/1.0"})
    try:
        with urlopen(request, timeout=12) as response:
            page = response.read(2_000_000).decode("utf-8", errors="replace")
    except OSError as error:
        print(f"::warning::Could not refresh {slug} ({error}). Keeping the existing link.")
        return None

    source = html.unescape(html.unescape(page)).replace("\\/", "/")
    match = re.search(pattern, source, flags=re.IGNORECASE)
    if match:
        print(f"::notice::{slug} embed ID {match[1]}")
        return match[1]
    print(f"::warning::No supported embed on the {slug} page. Keeping the existing link.")
    return None


file = Path("public/content.js")
content = file.read_text()
upload = embed_id("chroma", r"(?:itch\.zone/html/|itch\.io/embed-upload/|itch\.zone/game/)([0-9]+)")
video = embed_id(
    "the-light-we-leave-behind",
    r"(?:youtu\.be/|youtube(?:-nocookie)?\.com/(?:embed/|watch\?v=|shorts/))([a-zA-Z0-9_-]{11})",
)
if upload:
    content = re.sub(r"itchUpload: '\d*'", f"itchUpload: '{upload}'", content)
if video:
    content = re.sub(r"youtube: '[a-zA-Z0-9_-]*'", f"youtube: '{video}'", content)
file.write_text(content)
