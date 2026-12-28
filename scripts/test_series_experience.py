"""Verify the bilingual human-navigation redesign while preserving prior GOLDEN visuals."""
from __future__ import annotations
import argparse, json, sys
from pathlib import Path
from urllib.parse import unquote, urlsplit
from bs4 import BeautifulSoup

VISUAL_SELECTOR = '.anim-brand-shell, .aix-loop, .aix-eval, .aix-sec, .s5v'

def check_lessons(site, locale):
    hooks = Path(__file__).resolve().parents[1] / 'hooks'
    sys.path.insert(0, str(hooks))
    from locale_alternates import _tool_route_pairs
    specs = hooks / 'lesson_figures.json'
    localized = _tool_route_pairs('en') if locale else {}
    lang = int(locale == 'en/')
    count = 0
    for src, examples in json.loads(specs.read_text(encoding='utf-8')).items():
        path = site / locale / Path(localized.get(src, src)).with_suffix('') / 'index.html'
        article = BeautifulSoup(path.read_text(encoding='utf-8'), 'lxml')
        figures = article.select('[data-anim-shell][data-anim-fullscreen="on"] .lesson-diagram')
        assert len(figures) == len(examples), path
        assert not article.select('blockquote .lesson-diagram'), path
        if src.startswith('videos/'):
            assert article.select_one('.s5-video-watch__player video'), path
            assert article.select_one('.s5-video-watch__player ~ .anim-brand-shell + .s5-video-watch__summary'), path
        elif src.startswith('herramientas/'):
            assert article.select_one('.s5-tool-workbench + .anim-brand-shell'), path
        elif src.endswith('/00_presentacion_serie.md'):
            assert article.select_one('.s5-reader-context'), path
        elif src.startswith('series/'):
            assert article.select_one('.s5-reading-meta'), path
        assert any(fig.select_one('input[type="radio"]') for fig in figures), path
        for fig, spec in zip(figures, examples):
            assert fig.select_one('.ld-title').get_text() == spec['question'][lang], path
            views = spec['views']
            assert [v.get_text() for v in fig.select('.ld-take')] == [v['lesson'][lang] for v in views], path
            if len(views) > 1:
                assert 2 <= len(views) <= 3, path
                assert [v.get_text() for v in fig.select('label')] == [v['label'][lang] for v in views], path
                assert len(fig.select('input[checked]')) == 1, path
        count += len(figures)
    return count


def check_paths(site, locale, hub):
    base = site / locale
    sprite = '/' + locale + 'assets/learning-paths.svg'
    icons = BeautifulSoup((site / sprite[1:]).read_text(), 'xml')
    def check_icons(doc, count):
        images = doc.select('.lp-map use, .lp-directory use')
        assert len(images) == count
        for image in images:
            source, symbol = image['href'].split('#')
            assert source == sprite and icons.find('symbol', id=symbol), image

    for directory, count in [('temas', 18), ('articulos-tecnicos', 3)]:
        doc = BeautifulSoup((base / directory / 'index.html').read_text(), 'lxml')
        check_icons(doc, count)
        for link in doc.select('.lp-tile'):
            url = link['href']
            assert url.startswith('/' + locale + directory + '/') and (site / url[1:] / 'index.html').is_file(), url
        for jump in doc.select('.lp-jump a'):
            assert doc.find(id=jump['href'][1:]), jump

    curriculum = Path(__file__).resolve().parents[1] / 'hooks' / 'series_curriculum.json'
    for slug, series in json.loads(curriculum.read_text()).get('series', {}).items():
        if 'roadmap' not in series:
            continue
        path = base / 'series' / slug / '00_presentacion_serie' / 'index.html'
        intro = BeautifulSoup(path.read_text(), 'lxml')
        check_icons(intro, 3)
        expected = [item['data-sx-chapter-url'] for item in hub.select(f'#serie-{slug} [data-sx-chapter-url]')]
        assert expected and [link['href'] for link in intro.select('.lp-links a')] == expected, path


def check(site: Path, output: Path):
    results=[]
    for locale in ('','en/'):
        prefix='/'+locale
        hub=BeautifulSoup((site/locale/'series/index.html').read_text(),'lxml')
        check_paths(site, locale, hub)
        cards=hub.select('[data-sx-card]');details=hub.select('[data-sx-detail]');chapters=hub.select('[data-sx-chapter-url]')
        assert len(cards)==14 and len(details)==14 and len(chapters)==81
        assert len(hub.select('[data-sx-card] .sx-card-poster'))==14
        assert len(hub.select('[data-sx-card] [data-sx-card-video][data-src]'))==14
        assert not hub.select('[data-sx-card] [data-sx-card-video] video'), 'Series previews must not create video elements before user intent'
        assert sum(len(d.select('[data-sx-chapter-url]')) for d in details[6:13])==40
        assert len(hub.select('#serie-ai-accelerator-supply-chain [data-sx-chapter-url]'))==14
        assert len(hub.select('.sx-path'))==4
        assert not hub.select('a[href*="#mecanismo"]'), 'Series cards must not point to discarded guided mechanisms'
        players=hub.select('[data-sx-player] video')
        assert players
        for element in hub.select('[data-sx-hub] a[href], [data-sx-hub] video[poster], [data-sx-hub] track[src]'):
            raw=element.get('href') or element.get('poster') or element.get('src')
            if raw.startswith('#'):
                assert hub.find(id=raw[1:]),raw
                continue
            parsed=urlsplit(raw); assert not parsed.netloc,raw; assert parsed.path.startswith(prefix),raw
            path=site/unquote(parsed.path).lstrip('/')
            if parsed.path.endswith('/'): path/='index.html'
            assert path.is_file(),str(path)
        originals=0; advanced=0
        for path in sorted((site/locale/'series').glob('*/*/index.html')):
            doc=BeautifulSoup(path.read_text(),'lxml')
            if not doc.select_one('.s5-reader-context'): continue
            rel=path.relative_to(site/locale/'series')
            series_slug=rel.parts[0]
            if series_slug not in {'seguridad-ia','agentes-ia','agentes-voz-tiempo-real','coding-agents-agent-harnesses','context-engineering-memory-mcp','llm-inference-engineering-economics','evaluating-ai-systems-production'}:
                continue
            if rel.parts[1].startswith('00'): continue
            advanced+=1
            assert not doc.select('[data-sx-guide]'), str(path)
            assert not doc.select('.sx-reader-context,.sx-reader-next,[data-sx-reader-index]'), str(path)
            assert doc.select_one('.s5-reader-end'), str(path)
            if rel.parts[1] == '05-de-la-demo-a-produccion' and series_slug == 'agentes-ia':
                assert len(doc.select('.anim-brand-shell .lesson-diagram')) == 2, str(path)
            else:
                assert any(not item.select_one('.lesson-diagram') for item in doc.select(VISUAL_SELECTOR)), str(path)
                originals+=1
        assert advanced==40, advanced
        assert originals==39, originals
        results.append({'locale':locale or 'es','lesson_figures':check_lessons(site,locale),'series':14,'chapters':81,'advanced_chapters':advanced,'golden_visuals_direct':originals,'guided_replacements':0,'inline_players':len(players),'editorial_covers':len(hub.select('[data-sx-card] .sx-card-poster')),'lazy_motion_previews':len(hub.select('[data-sx-card] [data-sx-card-video][data-src]'))})
    output.parent.mkdir(parents=True,exist_ok=True)
    output.write_text(json.dumps({'status':'PASS','checks':results},ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({'status':'PASS','series_per_locale':14,'chapters_per_locale':81,'advanced_chapters_per_locale':40,'golden_visuals_direct':[x['golden_visuals_direct'] for x in results],'guided_replacements':0}))

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--site',type=Path,default=Path('site'));p.add_argument('--output',type=Path,default=Path('artifacts/series-ui-review/source-tests.json'));a=p.parse_args();check(a.site,a.output)
