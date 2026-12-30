"""Locale-local neighbours for reports and their dedicated video pages."""

from itertools import chain
from pathlib import PurePosixPath
import re


def company_sectors(files, records):
    """Keep the localized sector and order of each published report."""
    catalogue = files.get_file_from_path("analisis-de-empresas/index.md")
    if catalogue is None:
        return {}
    sectors = {}
    for sector, body in re.findall(r'data-sector="([^"]+)"(.*?)</section>', catalogue.content_string, re.S):
        # Enterprise software has a single report in the catalogue. Give it
        # reciprocal comparisons in the wider technology group.
        if sector == "enterprise":
            sector = "technology"
        for target in re.findall(r"\]\(([^)]+\.md)\)", body):
            src = "analisis-de-empresas/" + target
            if src in records:
                sectors.setdefault(sector, {})[src] = records[src]
    return sectors


def related_videos(files, entries):
    """Give each watch page links from its own series or company sector."""
    sources = {item["source_src_uri"]: item for item in entries}
    sectors = company_sectors(files, sources)
    groups = {}
    for src, item in sorted(sources.items()):
        parent = str(PurePosixPath(src).parent)
        if src == "articulos-tecnicos/proactive-reactive-agent-and-tool-calls.md":
            # The standalone demo belongs beside the voice series episode on async tools.
            parent = "series/agentes-voz-tiempo-real"
        groups.setdefault(parent, []).append(item)

    related = {src: [] for src in sources}
    # Prefer sector peers, then adjacent episodes or reports in the same market.
    # Wrap at the ends so the last episode also has a route to the beginning.
    sector_groups = (list(sector.values()) for sector in sectors.values())
    for group in chain(sector_groups, groups.values(), [entries]):
        for index, item in enumerate(group):
            links = related[item["source_src_uri"]]
            for offset in (1, -1, 2):
                peer = group[(index + offset) % len(group)]
                if len(links) < 3 and peer is not item and peer not in links:
                    links.append(peer)
    return related
