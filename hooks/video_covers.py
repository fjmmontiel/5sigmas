"""Illustrated editorial previews. Canonical media and discovery URLs stay intact."""
from pathlib import Path
from urllib.parse import urlsplit


COVERS = Path(__file__).resolve().parents[1] / "docs" / "assets" / "video-covers"


def illustrated_cover(poster: str, *, fallback: str | None = None, english: bool = False) -> str:
    """Resolve a matching language-neutral drawing, or keep the published poster."""
    path = urlsplit(poster).path.lstrip("/")
    if path.startswith("en/"):
        english = True
        path = path[3:]
    if path.startswith(("series/", "articulos-tecnicos/")) and ".." not in Path(path).parts:
        drawing = Path(path).with_suffix(".svg")
        if (COVERS / drawing).is_file():
            prefix = "/en" if english else ""
            return f"{prefix}/assets/video-covers/{drawing.as_posix()}"
    return fallback if fallback is not None else poster
