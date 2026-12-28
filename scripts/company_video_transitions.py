"""One-way, pre-approved replacements for existing company video pairs only."""
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re
import subprocess

import yaml

if __package__:
    from .publish_company_videos import RECEIPT, VIDEO_PATH, release_objects
else:
    from publish_company_videos import RECEIPT, VIDEO_PATH, release_objects


PINS = Path("scripts/company-video-transitions.sha256")
SUFFIXES = {"video": ".mp4", "video_poster": ".jpg",
            "video_captions": "-visual-text.vtt", "video_transcript": "-transcript.html"}
TIMING = {"video_duration", "video_chapters"}


def pins(text):
    result = {}
    for line in text.splitlines():
        digest, _, article = line.partition("  ")
        assert re.fullmatch("[0-9a-f]{64}", digest) and article not in result, line
        assert article.startswith("analisis-de-empresas/") and article.endswith(".md"), article
        assert VIDEO_PATH.fullmatch(article[:-3] + "-video.mp4"), article
        result[article] = digest
    assert len(result) <= 232
    return result


def spanish(text):
    fields = yaml.safe_load(text.split("---\n", 2)[1])
    return {k: v for k, v in fields.items() if k.startswith("video")}


def check_timing(meta, video, captions, transcript):
    stream, = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_streams", "-of", "json", video
    ]))["streams"]
    assert (stream["codec_name"], stream["width"], stream["height"], stream["r_frame_rate"]) == (
        "h264", 1920, 1080, "30/1"), video
    length = int(stream["nb_frames"]) / 30
    assert abs(float(stream["duration"]) - length) < .001, video
    chapters = meta["video_chapters"]
    header, *cues = captions.strip().split("\n\n")
    assert header == "WEBVTT" and len(chapters) == len(cues) == transcript.count("<h3>") == 12, video

    def stamp(seconds):
        ms = round(seconds * 1000)
        return f"00:{ms // 60000:02d}:{ms // 1000 % 60:02d}.{ms % 1000:03d}"

    previous = 0
    for chapter, cue in zip(chapters, cues):
        start, end, name = chapter["start"], chapter["end"], escape(chapter["name"])
        assert start == previous and end > start and name.strip(), video
        times, title, caption = cue.splitlines()
        assert times == f"{stamp(start)} --> {stamp(end)}" and title == name, video
        assert caption.strip() and f"<h3>{stamp(start)[3:8]} — {name}</h3>\n<p>{caption}</p>" in transcript, video
        previous = end
    assert abs(previous - length) < .000001 and meta["video_duration"] == f"PT{previous}S", video


def pair_digest(article, before, after, prior_hashes, hashes, root):
    """Bind the article, both original releases and every byte of both replacements."""
    pair = [article]
    for index, (directory, prefix) in enumerate((("docs", ""), ("locales/en", "en/"))):
        old, new = before[index], after[index]
        changed = {k for k in old.keys() | new.keys() if k not in old or k not in new or old[k] != new[k]}
        assert changed == TIMING and len(old["video_chapters"]) in (3, 4, 5), ("unexpected_media_delta", article)
        stem = article[:-3] + "-video"
        path = prefix + stem + ".mp4"
        files = {k: root / directory / (stem + ext) for k, ext in SUFFIXES.items()}
        assert all(new[k] == f.name and not f.is_symlink() for k, f in files.items()), path
        digests = {k: sha256(f.read_bytes()).hexdigest() for k, f in files.items()}
        assert prior_hashes[path] != hashes[path] == digests["video"], ("company_mp4", path)
        check_timing(new, files["video"], files["video_captions"].read_text(), files["video_transcript"].read_text())
        pair.append([old, prior_hashes[path], new, digests])
    return sha256(json.dumps(pair, sort_keys=True, default=str).encode()).hexdigest()


def verified_transitions(root, base, old, new):
    def git(*args):
        return subprocess.check_output(["git", *args], cwd=root, text=True)

    def prior(path):
        return git("show", f"{base}:{path}")

    approved = pins(prior(PINS)) if git("ls-tree", base, "--", PINS) else {}
    current = pins((root / PINS).read_text())
    assert approved.items() <= current.items(), "An approved video transition changed"
    prior_hashes = {path: digest for digest, path in (line.split("  ") for line in prior(RECEIPT).splitlines())}
    hashes = {path.relative_to("site").as_posix(): digest
              for path, digest in release_objects(root / RECEIPT).values()}
    touched = set(git("diff", "--name-only", "--no-renames", "-z", base, "--",
                      "docs/analisis-de-empresas", "locales/en/analisis-de-empresas").split("\0"))
    verified = set()
    for article in current:
        stem = article[:-3] + "-video"
        paths = {stem + ".mp4", "en/" + stem + ".mp4"}
        assert paths <= prior_hashes.keys() and paths <= hashes.keys(), article
        assets = {directory + stem + ext for directory in ("docs/", "locales/en/") for ext in SUFFIXES.values()}
        es = "docs/" + article
        changed = (assets & touched or old[article] != new[article]
                   or any(prior_hashes[p] != hashes[p] for p in paths))
        if not changed and es not in touched:
            continue
        before = (spanish(prior(es)), old[article])
        after = (spanish((root / es).read_text()), new[article])
        if not changed and before == after:
            continue
        assert article in approved, ("unapproved_company_transition", article)
        digest = pair_digest(article, before, after, prior_hashes, hashes, root)
        assert approved[article] == digest, ("unexpected_company_transition", article)
        verified.add(article)
    return verified
