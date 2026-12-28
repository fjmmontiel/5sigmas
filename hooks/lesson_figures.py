"""Insert bilingual worked examples at their own section, leaving media sources intact."""
import json
import re
from html import escape
from pathlib import Path

from locale_alternates import _tool_route_pairs

FIGURES = json.loads(Path(__file__).with_suffix('.json').read_text(encoding='utf-8'))
# The same bilingual example follows the localized calculator slug.
for canonical, localized in _tool_route_pairs('en').items():
    if canonical in FIGURES:
        FIGURES[localized] = FIGURES[canonical]

ICONS = {
    'chip': 'M5 5h14v14H5zM9 9h6v6H9zM8 2v3m8-3v3M8 19v3m8-3v3M2 8h3m-3 8h3m14-8h3m-3 8h3',
    'wave': 'M2 10v4m4-8v12M10 3v18m4-14v10m4-12v14m4-9v4',
    'ear': 'M5 10a7 7 0 1 1 13 4c-3 3-2 7-7 7a4 4 0 0 1-4-4M9 10a3 3 0 1 1 5 2l-2 3',
    'send': 'M2 10 22 3l-7 19-4-8-9-4Zm9 4L22 3',
    'db': 'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
    'alert': 'M12 3 2 21h20L12 3Zm0 6v5m0 3v.2',
    'check': 'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9Zm-13 0 3 3 5-6',
    'clock': 'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9Zm-9-5v5l4 2',
    'copy': 'M8 8h13v13H8zM4 16H3V3h13v1',
    'stack': 'M2 7 12 2l10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
    'split': 'M3 12h6l6-6h6m-4-4 4 4-4 4M9 12l6 6h6m-4-4 4 4-4 4',
    'note': 'M4 2h11l5 5v15H4zM8 9h5m-5 4h8m-8 4h6',
    'search': 'M17 10a7 7 0 1 1-7-7 7 7 0 0 1 7 7Zm-2 5 6 6',
    'image': 'M2 4h20v16H2zM2 17l6-6 4 4 3-3 7 7M15 8h1',
    'lock': 'M4 10h16v12H4zM7 10V7a5 5 0 0 1 10 0v3m-5 5v2',
    'square': 'M4 4h16v16H4z',
    'circle': 'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9Z',
}


def draw(view, lang, scale):
    def text(pair):
        return escape(pair[lang])

    kind = view['kind']
    items = view['items']
    if kind == 'flow':
        return ''.join(
            f'<div class="ld-step ld-{icon}"><svg aria-hidden="true" viewBox="0 0 24 24">'
            f'<path d="{ICONS[icon]}"/></svg><b>{text(title)}</b>{text(detail)}</div>'
            for icon, title, detail in items
        )
    if kind == 'fork':
        return f'<b class="ld-origin">{text(items[0])}</b>' + ''.join(
            f'<div class="ld-route"><b>{text(condition)}</b><i aria-hidden="true">→</i>{text(result)}</div>'
            for condition, result in items[1:]
        )
    rows = []
    for label, *values, detail in items:
        if kind == 'plot':
            start, end = values
            assert 0 <= start < end <= scale
            mark = (f'<i class="ld-track"><i style="margin-left:{start / scale:.3%};'
                    f'width:{(end - start) / scale:.3%}"></i></i>')
        elif kind == 'grid':
            mark = ''.join(f'<i class="ld-cell ld-c{cell}"></i>' for cell in values[0])
        else:
            raise ValueError(kind)
        rows.append(f'<div class="ld-row"><div class="ld-label">{text(label)}</div><div class="ld-marks" '
                    f'aria-hidden="true">{mark}</div><b>{text(detail)}</b></div>')
    return ''.join(rows)


def figure(spec, index, lang, include_html):
    key = f'lesson-{index}'
    views = spec['views']
    # Preserve the axis when the reader changes scenario.
    scale = max((row[2] for v in views if v['kind'] == 'plot' for row in v['items']), default=1)
    choices = []
    panels = []
    for k, view in enumerate(views):
        if len(views) > 1:
            checked = ' checked' if k == 0 else ''
            choices.append(f'<label><input type="radio" name="{key}"{checked}>'
                           f'{escape(view["label"][lang])}</label>')
        panels.append(f'<div class="ld-view"><div class="ld-{view["kind"]}">'
                      f'{draw(view, lang, scale)}</div><div class="ld-take">'
                      f'{escape(view["lesson"][lang])}</div></div>')
    return include_html(
        'snippets/lessons/diagram.html', key=key, anim_shell='on',
        example=('Ejemplo ilustrativo', 'Illustrative example')[lang],
        question=escape(spec['question'][lang]),
        choices='<div class="ld-choices">' + ''.join(choices) + '</div>' if choices else '',
        views=''.join(panels),
    )


def add_figures(html, src, english, include_html):
    locale = int(english)
    for index, spec in enumerate(FIGURES.get(src, [])):
        anchor = spec['after']
        # Reading time starts with a clock inside a blockquote. It is normalised
        # later by direct_reader_navigation and must stay a separate block.
        if anchor == 'intro':
            pattern = r'^<p>(?!⏱).*?</p>'
        elif anchor == 'workbench':
            # Leave controls and live results together above the worked example.
            pattern = r'(?=<section class="s5-section">)'
        elif anchor == 'watch':
            pattern = r'(?=<section class="s5-video-watch__summary")'
        elif isinstance(anchor, dict):
            # Long sections can change topic without a new heading.
            prefix = re.escape(anchor['paragraph'][locale])
            pattern = rf'^<p>(?:<strong>)?{prefix}.*?</p>'
        else:
            pattern = rf'^<h[23] id="{re.escape(anchor[locale])}">.*?</h[23]>'
        match = re.search(pattern, html, re.M | re.S)
        if not match:
            raise ValueError(f'Missing figure anchor on {src}: {anchor}')
        end = match.end()
        html = html[:end] + '\n' + figure(spec, index, locale, include_html) + html[end:]
    return html
