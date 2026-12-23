"""Select bilingual company checks only when the entire diff is company-local."""
import os
from pathlib import Path
import re
import subprocess

import yaml


RECEIPT = ".github/receipts/international-company-videos.sha256"
PUBLISH = "scripts/publish_company_videos.py"
ROOT = "analisis-de-empresas/"
ARTICLE = re.compile(r"(?:docs|locales/en)/analisis-de-empresas/((?:europa/|sp500/|apac/|latam/)?[a-z0-9_-]+)\.md")
VIDEO_SUFFIXES = ("-video.mp4", "-video.jpg", "-video-visual-text.vtt", "-video-transcript.html")

COUNTERS = {
    "scripts/test_video_schema_contract.py": r'(?:EXPECTED_VIDEO_LOCALE_SURFACES = |assert summary\["captions_transcript_complete"\] == )',
    "scripts/validate_series_07_video_unpublish.py": r'EXPECTED_PUBLIC_CATALOGUE = 91 \+ ',
    "scripts/verify_approved_video_batch_release.py": r'assert len\(company\) == ',
}


def shared_part(path, text, names, videos):
    """Ignore only company entries and literal catalogue counters, never executable changes."""
    if path == "locales/en/media.yml":
        data = yaml.safe_load(text)
        for name in names:
            data.pop(ROOT + name + ".md", None)
        return data
    if path == "locales/en/manifest.yml":
        data = yaml.safe_load(text)
        data["published_files"] = [f for f in data["published_files"] if f not in videos]
        return data
    if path == RECEIPT:
        media = {prefix + ROOT + n + "-video.mp4" for prefix in ("", "en/") for n in names}
        return [line for line in text.splitlines() if line.partition("  ")[2] not in media]
    if path == PUBLISH:
        for name in names:
            if re.fullmatch(r"[0-9]{2}_[a-z0-9_-]+", name):
                text = re.sub(r"\|" + name + r"(?=[|)])", "", text)
        return text
    if path in COUNTERS:
        return re.sub(r"(?m)^(\s*" + COUNTERS[path] + r")\d+\b", r"\1COUNT", text)
    return text


def companies(base):
    if not re.fullmatch("[0-9a-f]{40}", base):
        return []

    def git(*args):
        return subprocess.check_output(["git", *args], text=True)

    paths = git("diff", "--name-only", "--no-renames", "-z", base, "HEAD").strip("\0").split("\0")
    names = {m[1] for path in paths if (m := ARTICLE.fullmatch(path))}
    if not names or any(n.split("/")[-1] == "index" for n in names):
        return []
    articles = [Path(prefix + ROOT + n + ".md") for n in names for prefix in ("docs/", "locales/en/")]
    if not all(p.is_file() for p in articles):
        return []
    references = "\n".join(p.read_text() for p in articles)
    videos = {ROOT + n + suffix for n in names for suffix in VIDEO_SUFFIXES}
    for path in paths:
        if ARTICLE.fullmatch(path):
            continue
        if path.startswith(("docs/", "locales/en/")):
            rel = path.removeprefix("docs/").removeprefix("locales/en/")
            if rel in videos:
                continue
            if rel in references and (
                (rel.startswith("snippets/" + ROOT) and rel.endswith(".html"))
                or (rel.startswith("assets/images/") and rel.endswith((".jpg", ".png", ".webp")))
            ):
                continue
        if path not in {RECEIPT, PUBLISH, "locales/en/media.yml", "locales/en/manifest.yml", *COUNTERS}:
            return []
        before, after = (shared_part(path, git("show", rev + ":" + path), names, videos)
                         for rev in (base, "HEAD"))
        if before != after:
            return []
    return sorted(names)


if __name__ == "__main__":
    try:
        batch = companies(os.getenv("BASE_SHA", ""))
    except (subprocess.CalledProcessError, KeyError, ValueError, yaml.YAMLError, OSError):
        batch = []
    print(f"Bilingual company reports: {len(batch)}" if batch else "Full browser suite")
    with open(os.environ["GITHUB_OUTPUT"], "a") as out:
        print("companies=" + " ".join(batch), file=out)
