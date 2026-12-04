"""Resolve the same exact company MP4 objects used by the Pages publisher."""

from functools import lru_cache
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))
from scripts.publish_company_videos import MEDIA_ORIGIN, RECEIPT, SITE, release_objects


@lru_cache(maxsize=1)
def _release_urls(receipt: Path) -> dict[str, str]:
    return {
        path.relative_to(SITE).as_posix(): f"{MEDIA_ORIGIN}/{key}"
        for key, (path, _) in release_objects(receipt).items()
    }


def company_video_url(source_parent: Path, filename: str, locale: str) -> str:
    relative = (source_parent / filename).as_posix().lstrip("/")
    if locale != "es":
        relative = f"{locale}/{relative}"
    return _release_urls(ROOT / RECEIPT).get(relative, "")
