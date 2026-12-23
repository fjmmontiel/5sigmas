#!/usr/bin/env python3
"""Publish exact company video bytes before removing their Pages copies."""

from __future__ import annotations

import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET


SITE = Path("site")
RECEIPT = Path(".github/receipts/international-company-videos.sha256")
PAGE_ORIGIN = "https://5sigmas.com"
MEDIA_ORIGIN = "https://media.5sigmas.com"
BUCKET = "5sigmas-media"
SITEMAP_CONTENT = "{http://www.google.com/schemas/sitemap-video/1.1}content_loc"
VIDEO_PATH = re.compile(
    r"(?:en/)?analisis-de-empresas/"
    r"(?:(?:europa|sp500|apac|latam)/[a-z0-9_-]+|01_inditex|02_iberdrola|03_santander|04_bbva|12_acs|14_iag|17_sabadell|19_mapfre|22_puig|23_redeia|24_unicaja|25_merlin|26_acciona-energia|27_grifols|28_logista|29_enagas|30_acerinox|31_fluidra|32_sacyr|33_rovi|34_colonial|35_solaria|05_caixabank|06_endesa|07_arcelormittal|08_aena|09_ferrovial|10_repsol|11_naturgy|13_amadeus|15_telefonica|16_cellnex|18_bankinter|20_indra|21_acciona)-video\.mp4"
)


def release_objects(receipt: Path = RECEIPT) -> dict[str, tuple[Path, str]]:
    if not receipt.exists():
        return {}

    objects = {}
    seen_paths = set()
    for line in receipt.read_text(encoding="utf-8").splitlines():
        digest, separator, path = line.partition("  ")
        if not separator or not re.fullmatch(r"[a-f0-9]{64}", digest) or not VIDEO_PATH.fullmatch(path):
            raise ValueError(f"Invalid company video receipt entry: {line!r}")
        if path in seen_paths:
            raise ValueError(f"Duplicate company video receipt path: {path}")
        seen_paths.add(path)
        key = f"company-video/{digest}/{path}"
        objects[key] = (SITE / path, digest)
    if not objects:
        raise ValueError("Company video receipt is empty")
    return objects


def validate_delivery_urls(objects: dict[str, tuple[Path, str]]) -> None:
    for locale in ("", "en/"):
        directory = SITE / locale
        sitemap = ET.parse(directory / "video-sitemap.xml")
        actual = {
            element.text
            for element in sitemap.iter(SITEMAP_CONTENT)
            if element.text
            and element.text.startswith(f"{MEDIA_ORIGIN}/")
            and ("/company-video/" in element.text or "/analisis-de-empresas/" in element.text)
        }
        expected = {}
        for key, (path, _) in objects.items():
            relative = path.relative_to(SITE).as_posix()
            if relative.startswith(f"{locale}analisis-de-empresas/"):
                watch = path.relative_to(directory).with_suffix("")
                expected[watch] = f"{MEDIA_ORIGIN}/{key}"
        if actual != set(expected.values()):
            raise ValueError(f"{locale or 'es'} video sitemap differs from company video receipt")
        if not expected:
            continue

        catalogue = json.loads((directory / "videos/catalog.json").read_text(encoding="utf-8"))
        entries = {item["watch_url"]: item for item in catalogue["videos"]}
        for watch, url in expected.items():
            watch_url = f"{PAGE_ORIGIN}/{locale}videos/{watch.as_posix()}/"
            entry = entries.get(watch_url, {})
            if entry.get("video_url") != url:
                raise ValueError(f"Company video catalogue URL mismatch: {watch_url}")
            watch_html = (directory / "videos" / watch / "index.html").read_text(encoding="utf-8")
            source_url = entry.get("source_url", "")
            article_relative = source_url.removeprefix(f"{PAGE_ORIGIN}/{locale}")
            if not article_relative.startswith("analisis-de-empresas/") or ".." in article_relative:
                raise ValueError(f"Company video catalogue has an invalid article URL: {source_url}")
            article_html = (directory / article_relative / "index.html").read_text(encoding="utf-8")
            source_tag = f'<source src="{url}" type="video/mp4">'
            schema_content_url = re.compile(r'"contentUrl"\s*:\s*"' + re.escape(url) + '"')
            if source_tag not in watch_html or source_tag not in article_html or not schema_content_url.search(watch_html):
                raise ValueError(f"Company video playback HTML or VideoObject URL mismatch: {watch_url}")


def open_video(url: str, *, byte_range: bool = False):
    headers = {"Origin": PAGE_ORIGIN, "User-Agent": "5sigmas-release-verifier/1.0"}
    if byte_range:
        headers["Range"] = "bytes=0-0"
    return urlopen(Request(url, headers=headers), timeout=30)


def verify_video(url: str, size: int, digest: str) -> None:
    with open_video(url) as response:
        if (
            response.url != url
            or response.status != 200
            or response.headers.get("Content-Type") != "video/mp4"
            or response.headers.get("Access-Control-Allow-Origin") != PAGE_ORIGIN
            or response.headers.get("Content-Length") != str(size)
            or hashlib.file_digest(response, "sha256").hexdigest() != digest
        ):
            raise ValueError(f"Public video failed exact-byte, MIME or CORS verification: {url}")

    with open_video(url, byte_range=True) as response:
        if (
            response.url != url
            or response.status != 206
            or response.headers.get("Content-Range") != f"bytes 0-0/{size}"
            or response.headers.get("Access-Control-Allow-Origin") != PAGE_ORIGIN
            or len(response.read(2)) != 1
        ):
            raise ValueError(f"Public video failed HTTP range or CORS verification: {url}")


def ensure_uploaded(endpoint: str, key: str, path: Path) -> None:
    command = ["aws", "--no-cli-pager", "--endpoint-url", endpoint, "s3api"]
    object_args = ["--bucket", BUCKET, "--key", key]
    head = subprocess.run(
        [*command, "head-object", *object_args],
        capture_output=True,
        text=True,
    )
    if head.returncode == 0:
        return
    if "An error occurred (404)" not in head.stderr:
        raise ValueError(f"R2 lookup failed for {path.name} (AWS CLI exit {head.returncode})")

    result = subprocess.run(
        [
            *command, "put-object", *object_args, "--body", str(path),
            "--if-none-match", "*", "--content-type", "video/mp4",
            "--cache-control", "public, max-age=31536000, immutable",
            "--storage-class", "STANDARD",
        ],
        capture_output=True,
        text=True,
    )
    if result.returncode and "PreconditionFailed" not in result.stderr:
        raise ValueError(f"R2 upload failed for {path.name} (AWS CLI exit {result.returncode})")


def main() -> None:
    objects = release_objects()
    validate_delivery_urls(objects)
    if not objects:
        return

    for path, digest in objects.values():
        with path.open("rb") as source:
            if hashlib.file_digest(source, "sha256").hexdigest() != digest:
                raise ValueError(f"Built video differs from approved receipt: {path}")

    account = os.environ.get("R2_ACCOUNT_ID", "")
    if not re.fullmatch(r"[a-f0-9]{32}", account):
        raise ValueError("R2_ACCOUNT_ID is missing or invalid")
    endpoint = f"https://{account}.r2.cloudflarestorage.com"
    for key, (path, digest) in objects.items():
        url = f"{MEDIA_ORIGIN}/{key}"
        ensure_uploaded(endpoint, key, path)
        verify_video(url, path.stat().st_size, digest)

    for path, _ in objects.values():
        path.unlink()
    print(f"Verified and removed {len(objects)} company video copies from the Pages artifact.")


if __name__ == "__main__":
    main()
