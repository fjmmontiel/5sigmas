"""Source-derived series explorer and causal scenes. Review-only, no media rewrites."""
from __future__ import annotations
import json
import re
import sys
from html import escape
from pathlib import Path
import yaml
from mkdocs.utils.meta import get_data
from markdown.extensions.toc import slugify

HOOKS_DIR = Path(__file__).resolve().parent
if str(HOOKS_DIR) not in sys.path:
    sys.path.insert(0, str(HOOKS_DIR))
from video_covers import illustrated_cover
from lesson_figures import add_figures

ROOT = Path(__file__).resolve().parents[1]
CURRICULUM = json.loads((ROOT / 'hooks/series_curriculum.json').read_text(encoding='utf-8'))
SERIES, PAGE_MAP = [], {}
PREFIX, EN = '', False
GUIDES = {'seguridad-ia':'security','agentes-ia':'agent','agentes-voz-tiempo-real':'voice',
          'coding-agents-agent-harnesses':'coding','context-engineering-memory-mcp':'context',
          'llm-inference-engineering-economics':'inference','evaluating-ai-systems-production':'evaluation'}
PROTECTED = {'series/modelos-razonadores/01-que-es-razonar.md',
             'videos/series/agentes-ia/03-como-evaluar-un-agente.md'}

def t(es, en): return en if EN else es
def esc(value): return escape(str(value or ''), quote=True)
def local(value): return value['en' if EN else 'es']
def target(s): return f'{PREFIX}/series/#serie-{s["slug"]}'
def route(path):
    p=Path(path)
    relative=p.parent.as_posix() if p.name=='index.md' else p.with_suffix('').as_posix()
    return f'{PREFIX}/{relative.strip("/")}/'

def media(meta, src, files, docs_dir):
    video=str(meta.get('video') or '')
    if not video or '://' in video: return {}
    parent=Path(src).parent
    poster=str(meta.get('video_poster') or Path(video).with_suffix('.jpg'))
    watch=(Path('videos')/parent/Path(video).with_suffix('.md')).as_posix()
    if not files.get_file_from_path(watch): return {}
    if not (Path(docs_dir)/parent/video).is_file() or not (Path(docs_dir)/parent/poster).is_file(): return {}
    result={'poster':f'{PREFIX}/{parent.as_posix()}/{poster}', 'watch':route(watch),
            'video':f'{PREFIX}/{parent.as_posix()}/{video}'}
    vtt=str(meta.get('video_captions') or Path(video).with_suffix('.vtt').as_posix())
    if (Path(docs_dir)/parent/vtt).is_file(): result['track']=f'{PREFIX}/{parent.as_posix()}/{vtt}'
    return result

def on_files(files, config, **kwargs):
    global SERIES, PAGE_MAP, PREFIX, EN
    extra=config.get('extra') or {}
    EN=str(extra.get('content_language') or 'es').startswith('en')
    PREFIX='/en' if EN else ''
    SERIES, PAGE_MAP=[],{}
    declared=yaml.safe_load((ROOT/'locales/en/media.yml').read_text()) or {} if EN else {}
    label=(extra.get('reader_ui') or {}).get('learn_section','Aprender')
    sections=next((item[label] for item in config.get('nav',[]) if isinstance(item,dict) and label in item),[])
    for section in sections:
        if not isinstance(section,dict): continue
        title,items=next(iter(section.items()))
        if not isinstance(items,list): continue
        entries=[]
        for item in items:
            src=item if isinstance(item,str) else next(iter(item.values()))
            if not isinstance(src,str) or not src.startswith('series/'): continue
            file=files.get_file_from_path(src)
            if file is None: raise ValueError(f'Missing series source: {src}')
            meta=get_data(file.content_string)[1]
            meta.update(declared.get(src,{}))
            entries.append({'src':src,'url':route(src),'title':str(meta.get('title') or (next(iter(item.keys())) if isinstance(item,dict) else Path(src).stem)),
                            'description':str(meta.get('description') or ''),**media(meta,src,files,config['docs_dir'])})
        if not entries: continue
        slug=Path(entries[0]['src']).parts[1]
        chapters=[e for e in entries if not Path(e['src']).name.startswith('00')]
        intro=next((e for e in entries if Path(e['src']).name.startswith('00')),None)
        curriculum=CURRICULUM['series'][slug]
        if curriculum['lessons'] and len(curriculum['lessons'])!=len(chapters): raise ValueError(f'Curriculum drift: {slug}')
        s={'slug':slug,'number':len(SERIES)+1,'title':str(title),'chapters':chapters,'intro':intro,
           'description':local(curriculum['promise']),'curriculum':curriculum,'entries':entries,
           'facets':[p['id'] for p in CURRICULUM['paths'] if slug in p['series']]}
        SERIES.append(s)
        for e in entries:
            PAGE_MAP[e['src']]=(s,e)
            if e.get('watch'): PAGE_MAP['videos/'+e['src']]=(s,e)
    if len(SERIES)!=14 or sum(len(s['chapters']) for s in SERIES)!=81: raise ValueError('Series inventory requires review')
    return files

# Mechanism-only covers: no tiny slide text, stock art, fonts or regenerated videos.
def cover(s, small=False):
    n=s['number']; kind=GUIDES.get(s['slug'],'foundation')
    if n==1: art='<circle cx="66" cy="60" r="19"/><circle cx="66" cy="122" r="19"/><path d="M85 60L150 90M85 122L150 90M150 90L210 90"/><rect x="150" y="63" width="60" height="54" rx="4"/><path class="sx-ink" d="M210 90H270"/><circle class="sx-fill" cx="278" cy="90" r="12"/>'
    elif n==2: art='<path d="M36 115H302"/>'+''.join(f'<circle cx="{x}" cy="115" r="{r}"/><path d="M{x} {115-r}V{y}"/>' for x,r,y in [(55,7,80),(119,10,62),(191,13,42),(273,18,22)])
    elif n==3: art='<rect x="40" y="38" width="58" height="48" rx="3"/><path d="M45 77L63 58L80 68L92 52"/><path d="M40 124h58M40 137h42M240 59h55M240 74h42M240 89h49"/><path d="M104 65L166 90L230 72M104 126L166 90L239 129"/><circle class="sx-fill" cx="167" cy="90" r="18"/>'
    elif n==4: art='<path d="M28 90H72L137 40M72 90H137M72 90L137 140M164 40L244 90M164 90H244M164 140L244 90M244 90H300"/>'+''.join(f'<circle cx="150" cy="{y}" r="13"/>' for y in [40,90,140])+'<circle class="sx-fill" cx="274" cy="90" r="11"/>'
    elif n==5: art='<path d="M34 149H300M34 149V30"/>'+''.join(f'<rect x="{x}" y="{y}" width="32" height="{149-y}"/>' for x,y in [(65,106),(126,80),(187,67),(248,40)])+'<path class="sx-ink" d="M62 119L144 73L203 84L280 28"/>'
    elif n==6: art='<circle cx="101" cy="130" r="56"/><path d="M37 130H166M101 74V171"/><rect x="205" y="33" width="43" height="43" rx="3"/><path d="M180 55H205M248 55H277M181 42v25M277 42v25M143 101L205 77"/><path class="sx-ink" d="M249 92l32 29m-25-3 25 3-4-23"/>'
    elif kind=='security': art='<rect x="38" y="51" width="60" height="82" rx="4"/><path d="M51 69H84M51 82H84M51 96H76M110 91H169M185 35v114M185 91H255"/><rect class="sx-fill" x="173" y="75" width="24" height="30" rx="3"/><path d="M258 85l8 8 21-25" class="sx-ink"/>'
    elif kind=='agent': art='<path d="M69 57H269V128H69V57M258 49l12 8-12 8M81 120l-12 8 12 8"/>'+''.join(f'<rect x="{x}" y="{y}" width="48" height="38" rx="4" class="{cl}"/>' for x,y,cl in [(44,38,''),(245,38,'sx-fill'),(245,109,''),(44,109,'')])
    elif kind=='voice': art='<path d="M31 54H310M31 125H310"/>'+''.join(f'<path class="{cl}" d="M{x} {mid-h}v{h*2}"/>' for mid,start,cl in [(54,44,''),(125,166,'sx-ink')] for x,h in [(start+i*9,8+(i*7)%24) for i in range(14)])+'<path d="M202 24V156" stroke-dasharray="4 5"/>'
    elif kind=='coding': art='<rect x="37" y="31" width="173" height="125" rx="4"/><path d="M53 59H192M53 85H146M53 112H183M53 137H123"/><path class="sx-ink" d="M220 87h44m-12-9 12 9-12 9M268 125l11 11 30-37"/>'
    elif kind=='context': art=''.join(f'<rect x="{30+i*13}" y="{30+i*25}" width="75" height="35" rx="3"/>' for i in range(4))+'<path d="M130 90H185"/><rect x="194" y="30" width="108" height="123" rx="4"/><rect class="sx-fill" x="207" y="43" width="80" height="26" rx="2"/><rect x="207" y="79" width="80" height="26" rx="2"/><path d="M207 122h67"/>'
    elif kind=='inference': art='<path d="M29 135H308"/>'+''.join(f'<rect x="{40+i*23}" y="{50 if i<5 else 91}" width="17" height="{69 if i<5 else 28}" class="{("sx-fill" if i==5 else "")}"/>' for i in range(11))+'<path class="sx-ink" d="M155 32V150" stroke-dasharray="4 4"/>'
    else: art=''.join(f'<rect x="{56+i*45}" y="{42+j*47}" width="28" height="28" rx="2" class="{("sx-fill" if (i+j)%4==0 else "")}"/>' for j in range(3) for i in range(5))
    return f'<svg class="sx-cover" viewBox="0 0 340 184" role="img" aria-label="{esc(s["title"])}"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{art}</g></svg>'

def card_visual(s, label):
    """Use the chapter illustration as the cover while retaining the original video preview."""
    intro=s.get('intro') or {}
    source=intro if intro.get('poster') else next((entry for entry in s.get('entries',[]) if entry.get('poster')), {})
    poster=source.get('poster')
    video=source.get('video')
    if not poster:
        return cover(s)
    preview=(f'<span class="sx-card-preview-slot" data-sx-card-video data-src="{esc(video)}" aria-hidden="true"></span>' if video else '')
    return (
        f'<span class="sx-card-cover" data-sx-card-cover>'
        f'<img class="sx-card-poster" src="{esc(illustrated_cover(poster))}" alt="" loading="lazy" decoding="async" aria-hidden="true">'
        f'{preview}<span class="sx-card-cover-shade" aria-hidden="true"></span>'
        f'<span class="sx-card-number">{s["number"]:02}</span>'
        f'<span class="sx-card-badge">{esc(label)}</span>'
        f'</span>'
    )

def video_panel(entry, identifier):
    if not entry or not entry.get('video'): return ''
    track=f'<track kind="captions" src="{esc(entry["track"])}" srclang="{t("es","en")}" label="{t("Español","English")}">' if entry.get('track') else ''
    return f'''<div class="sx-player" data-sx-player data-sx-follow-player><video id="{identifier}" controls playsinline preload="none" poster="{esc(illustrated_cover(entry['poster']))}" data-src="{esc(entry['video'])}" aria-label="{esc(entry['title'])}">{track}</video><button type="button" class="sx-player-start" data-sx-play aria-controls="{identifier}"><span aria-hidden="true">▶</span>{t('Reproducir aquí','Play here')}</button><a class="sx-player-fallback" href="{esc(entry['watch'])}">{t('Abrir página del vídeo y transcripción','Open video page and transcript')} ↗</a></div>'''

def gallery():
    by_slug={s['slug']:s for s in SERIES}
    path_titles={p['id']:local(p['title']) for p in CURRICULUM['paths']}
    cards,details=[],[]
    labels=[('all',t('Todas','All'))]+[(p['id'],local(p['title'])) for p in CURRICULUM['paths']]
    filters=''.join(f'<button type="button" data-sx-filter="{k}" aria-pressed="{str(k=="all").lower()}">{esc(v)}</button>' for k,v in labels)
    paths=[]
    for p in CURRICULUM['paths']:
        links=''.join(f'<a href="#serie-{slug}"><span>{by_slug[slug]["number"]:02}</span>{esc(by_slug[slug]["title"])}</a>' for slug in p['series'])
        paths.append(f'<div class="sx-path"><h3>{esc(local(p["title"]))}</h3><p>{esc(local(p["description"]))}</p><ol>{"".join(f"<li>{link}</li>" for link in re.findall(r"<a .*?</a>",links))}</ol></div>')
    for s in SERIES:
        n=len(s['chapters']); curricula=s['curriculum']; learn=curricula['lessons']
        search=' '.join([s['title'],s['description'],*(c['title'] for c in s['chapters'])])
        label=path_titles.get(s['facets'][0],t('Serie','Series')) if s['facets'] else t('Serie','Series')
        cards.append(f'''<div class="sx-series-card" data-sx-card data-facets="{' '.join(s['facets'])}" data-search="{esc(search)}" data-series-number="{s['number']}" data-series-slug="{esc(s['slug'])}"><a class="sx-card-art" href="#serie-{s['slug']}" aria-label="{t('Abrir serie','Open series')}: {esc(s['title'])}">{card_visual(s,label)}</a><div class="sx-card-copy"><span class="sx-meta">{n} {t('capítulos','chapters')} · {esc(label)}</span><h2><a href="#serie-{s['slug']}">{esc(s['title'])}</a></h2><p>{esc(s['description'])}</p><div class="sx-card-progress" data-sx-progress data-sx-total="{n}" hidden><div><span>{t('Tu progreso','Your progress')}</span><strong data-sx-progress-label></strong></div><i aria-hidden="true"><span data-sx-progress-bar></span></i></div><a class="sx-card-open" href="#serie-{s['slug']}">{t('Explorar serie','Explore series')} <span aria-hidden="true">→</span></a></div></div>''')
        preview=next((e for e in ([s['intro']] if s['intro'] else [])+s['chapters'] if e and e.get('video')),None)
        steps=[]
        for i,c in enumerate(s['chapters']):
            question=local(learn[i]['question']) if learn else c['title']
            watch=f'<button type="button" data-sx-preview="{esc(json.dumps(c,ensure_ascii=False))}">{t("Ver aquí","Watch here")}</button>' if c.get('video') else ''
            steps.append(f'''<li class="sx-chapter" data-sx-chapter-url="{esc(c['url'])}"><span class="sx-chapter-number">{i+1:02}</span><div><span class="sx-meta">{esc(c['title']) if learn else t('Capítulo','Chapter')+' '+str(i+1)}</span><h3><a href="{esc(c['url'])}">{esc(question)}</a></h3><div class="sx-chapter-actions"><a href="{esc(c['url'])}">{t('Leer','Read')} →</a>{watch}</div></div></li>''')
        prereq=''.join(f'<a href="#serie-{slug}">{esc(by_slug[slug]["title"])}</a>' for slug in curricula['prerequisites']) or t('No necesitas conocimientos previos.','No prior knowledge needed.')
        next_s=by_slug[curricula['next']]
        details.append(f'''<details class="sx-series-detail" id="serie-{s['slug']}" data-sx-detail data-number="{s['number']}"><summary>{esc(s['title'])} · {n} {t('capítulos','chapters')}</summary><a class="sx-back" href="#catalogo">← {t('Todas las series','All series')}</a><div class="sx-detail-heading"><div class="sx-meta">{t('Serie','Series')} {s['number']:02} / 13 · {n} {t('capítulos','chapters')}</div><h2 tabindex="-1">{esc(s['title'])}</h2><p>{esc(s['description'])}</p></div><div class="sx-series-stage"><div class="sx-feature-video">{video_panel(preview,'sx-video-'+s['slug']) or cover(s)}<div class="sx-current-video" data-sx-current-video>{esc(preview['title']) if preview else ''}</div><div class="sx-preparation"><strong>{t('Antes de empezar','Before you start')}</strong><span>{prereq}</span>{('<a class="sx-original-intro" href="'+esc(s['intro']['url'])+'">'+t('Leer la presentación original','Read the original introduction')+' →</a>') if s['intro'] else ''}</div></div><div class="sx-roadmap"><div class="sx-roadmap-title"><h3>{t('El recorrido','The path')}</h3><span>{n} {t('capítulos','chapters')}</span></div><ol>{''.join(steps)}</ol></div></div><div class="sx-series-bottom"><a class="sx-primary" href="{esc(s['chapters'][0]['url'])}">{t('Empezar por el capítulo 1','Start with chapter 1')} →</a><a href="#mapa">{t('Ver el mapa de aprendizaje','See the learning map')}</a></div><nav class="sx-next-series"><div><span class="sx-meta">{t('Siguiente paso recomendado','Suggested next step')}</span><p>{esc(local(curricula['why']))}</p></div><a href="#serie-{next_s['slug']}">{esc(next_s['title'])} →</a></nav></details>''')
    featured=SERIES[0]
    series_count = len(SERIES)
    chapter_count = sum(len(series['chapters']) for series in SERIES)
    return f'''<div class="s5-landing s5-series-hub sx-v2" data-sx-hub data-locale="{t('es','en')}"><div data-sx-overview><header class="sx-library-heading"><div><span class="sx-meta">{t(f'Aprender · {series_count} series · {chapter_count} capítulos',f'Learn · {series_count} series · {chapter_count} chapters')}</span><h1>{t('Explora las series de IA.','Explore the AI series.')}</h1><p>{t('Empieza desde cero o elige qué quieres entender. Vídeos, visuales y fuentes, en un recorrido claro.','Start from scratch or choose what to understand. Videos, visual explanations and sources along a clear path.')}</p></div><a class="sx-primary" href="#serie-{featured['slug']}">{t('Empieza desde cero','Start from scratch')} →</a></header><aside class="sx-resume" data-sx-resume hidden><span>{t('Última lectura en este navegador','Last reading in this browser')}</span><strong data-sx-resume-title></strong><a data-sx-resume-link>{t('Continuar','Continue')} →</a></aside><details class="sx-learning-map" id="mapa"><summary><span>{t('Encuentra tu recorrido','Find your path')}</span><small>{t('4 recorridos conectados · puedes entrar por cualquier serie','4 connected paths · start with any series')}</small><span aria-hidden="true">+</span></summary><div class="sx-map-grid">{''.join(paths)}</div></details><section class="sx-catalog" id="catalogo"><div class="sx-catalog-tools"><h2>{t('Todas las series','All series')} <span data-sx-count role="status">{series_count}</span></h2><label><span class="sx-visually-hidden">{t('Buscar serie o pregunta','Search a series or question')}</span><input type="search" data-sx-search placeholder="{t('Busca una idea, tema o pregunta…','Find an idea, topic or question…')}" autocomplete="off"></label></div><div class="sx-filters" role="group" aria-label="{t('Recorrido','Path')}">{filters}</div><div class="sx-catalog-grid">{''.join(cards)}</div><div data-sx-empty hidden><p>{t('No hay coincidencias para esta búsqueda.','No matches for this search.')}</p><button type="button" data-sx-clear>{t('Mostrar todas las series','Show all series')}</button></div></section></div><div class="sx-series-details">{''.join(details)}</div><noscript><p>{t('Sin JavaScript puedes desplegar las series y abrir todos sus capítulos.','Without JavaScript you can expand each series and open every chapter.')}</p></noscript></div>'''

def chapter_roadmap(series):
    """Group real chapter URLs into illustrated stages in the reader's language."""
    chapters = series['chapters']
    stages = series['curriculum']['roadmap']
    if sum(len(stage['chapters']) for stage in stages) != len(chapters):
        raise ValueError(f"Check roadmap against chapter list: {series['slug']}")
    heading = t('La serie en tres pasos', 'The series in three steps')
    rows = []
    position = 0
    for number, stage in enumerate(stages, 1):
        links = []
        for label in stage['chapters']:
            chapter = chapters[position]
            position += 1
            links.append(
                f'<a href="{esc(chapter["url"])}"><span>{position:02}</span>'
                f'{esc(local(label))}<i aria-hidden="true">→</i></a>'
            )
        rows.append(
            f'<div class="lp-step"><svg viewBox="0 0 200 96" aria-hidden="true">'
            f'<use href="{PREFIX}/assets/learning-paths.svg#{esc(stage["art"])}"/></svg>'
            f'<div class="lp-copy"><strong>{number}. {esc(local(stage["title"]))}</strong>'
            f'<span>{esc(local(stage["example"]))}</span></div>'
            f'<div class="lp-links">{"".join(links)}</div></div>'
        )
    return (f'<nav class="lp-map" aria-label="{heading}"><div class="lp-head">{heading}</div>'
            f'<div class="lp-steps">{"".join(rows)}</div></nav>')


def on_page_markdown(markdown, page, **kwargs):
    # The separator directly below this paragraph otherwise creates a Setext heading.
    if page.file.src_uri == 'series/multimodalidad-iag/01-el-problema.md':
        return re.sub(r'^(Eso puede lograrse con embeddings conjuntos,.*)\n---$',
                      lambda m: m[1] + '\n{: #' + slugify(m[1], '-') + '}\n\n---',
                      markdown, flags=re.M)
    return markdown


def on_page_content(html,page,config,files,**kwargs):
    src=page.file.src_uri
    if src=='series/index.md': return gallery()
    if src in {'visuales/index.md','videos/index.md'}:
        # Ver already has a compact three-action jump navigator. Turn its
        # "guided paths" action into the canonical Series entry instead of adding
        # a second row of controls that pushes the first video below the fold.
        if src == 'visuales/index.md' and 's5-visual-hub__jump' in html:
            html=re.sub(
                r'<a\s+href=["\']#(?:rutas|routes)["\'][^>]*>.*?</a>',
                lambda _: f'<a class="sx-series-entry" href="{PREFIX}/series/">{t("Series","Series")}</a>',
                html,
                count=1,
                flags=re.S,
            )
        else:
            link=f'<nav class="sx-discovery-banner"><span>{t("¿Quieres entender el tema completo?","Want to understand the whole topic?")}</span><a href="{PREFIX}/series/">{t("Explora todas las series","Explore all series")} →</a><a href="{PREFIX}/series/#mapa">{t("Encuentra tu recorrido","Find your path")}</a></nav>'
            html=re.sub(r'(</h1>)',lambda m:m[0]+link,html,count=1)
        return html
    html = add_figures(html, src, EN, config.plugins['macros'].macros['include_html'])
    match=PAGE_MAP.get(src)
    if not match or src in PROTECTED: return html
    series, entry = match
    if src == entry['src'] and entry is series['intro'] and series['curriculum'].get('roadmap'):
        # Keep the existing video and put the map before the introduction or its metadata.
        opening = re.search(r'^<div class="sm-wrap"|^<p>(?!⏱)', html, re.M)
        if not opening:
            raise ValueError(f'Missing series introduction: {src}')
        return html[:opening.start()] + chapter_roadmap(series) + html[opening.start():]
    # Article pages already have the canonical reader context, chapter rail and
    # continuation injected by reading_navigation/direct_reader_navigation.
    # Keep this lightweight Series context only on generated watch pages so we
    # never render two competing chapter navigators around the same article.
    if not src.startswith('videos/'): return html
    s,entry=match
    index=next((i for i,c in enumerate(s['chapters']) if c['src']==entry['src']),None)
    count=len(s['chapters'])
    position=t('Presentación','Introduction') if index is None else f'{t("Capítulo","Chapter")} {index+1} / {count}'
    bar=f'<nav class="sx-reader-context" aria-label="{t("Tu recorrido","Your path")}"><a href="{PREFIX}/series/">{t("Todas las series","All series")}</a><span aria-hidden="true">/</span><a href="{target(s)}">{esc(s["title"])}</a><span>{position}</span></nav>'
    html=re.sub(r'(</h1>)',lambda m:m[0]+bar,html,count=1)
    if index is not None:
        if index+1<count:
            following=s['chapters'][index+1];url=following['url'];label=following['title'];why=t('Continúa dentro de esta serie.','Continue within this series.')
        else:
            next_s=next(x for x in SERIES if x['slug']==s['curriculum']['next']);url=target(next_s);label=next_s['title'];why=local(s['curriculum']['why'])
        html+=f'<nav class="sx-reader-next"><div><span class="sx-meta">{t("Tu siguiente paso","Your next step")}</span><p>{esc(why)}</p><a href="{esc(url)}">{esc(label)} →</a></div><a href="{target(s)}">{t("Ver el recorrido completo","See the full path")}</a></nav>'
    return html


def on_post_page(output, page, config, **kwargs):
    """Expose Series in the existing navigation without replacing its visual shell."""
    def replace_link(match):
        opening, text, closing = match.groups()
        if re.sub(r'<[^>]+>', '', text).strip() not in {'Aprender', 'Learn'}:
            return match[0]
        opening = re.sub(r'href=["\'][^"\']*["\']', f'href="{PREFIX}/series/"', opening)
        return opening + 'Series' + closing
    return re.sub(r'(<a\b[^>]*class=["\'][^"\']*md-tabs__link[^"\']*["\'][^>]*>)(.*?)(</a>)', replace_link, output, flags=re.S)
