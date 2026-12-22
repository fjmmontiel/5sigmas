"""
Hook: reading_time.py
Calcula el tiempo de lectura de cada página excluyendo:
  - Bloques <details>...</details> (tooltips desplegables)
  - Macros {{ include_html(...) }} (snippets interactivos)
  - Bloques de código
  - Etiquetas HTML restantes

Inyecta page.meta['reading_time'] antes de que el tema Material
lo renderice, por lo que el valor aparece en el header de la página.
"""
from html import escape
import re

WORDS_PER_MINUTE = 230  # velocidad de lectura técnica
FRONT_MATTER_RE = re.compile(r"\A---\s*\n[\s\S]*?\n---\s*(?:\n|$)")


def _company_report(page):
    path = page.file.src_uri
    return path.startswith("analisis-de-empresas/") and not path.endswith("/index.md")


def on_page_markdown(markdown, page, config, **kwargs):
    # English series retain their existing author-supplied reading estimates.
    if config["theme"]["language"] == "en" and not _company_report(page):
        return

    # Keep the existing hook order so the `reading_time` page metadata cannot
    # shadow the mkdocs-macros helper with the same name. Count the source file
    # instead of macro-expanded Markdown when MkDocs exposes it (1.6+).
    raw_source = getattr(page.file, "content_string", None)
    text = raw_source if isinstance(raw_source, str) and raw_source else markdown
    text = FRONT_MATTER_RE.sub("", text, count=1)

    # Excluir tooltips <details>...</details>
    text = re.sub(r'<details[\s\S]*?</details>', '', text, flags=re.IGNORECASE)

    # Excluir macros de snippets {{ ... }}
    text = re.sub(r'\{\{[^}]+\}\}', '', text)

    # Excluir bloques de código ```...```
    text = re.sub(r'```[\s\S]*?```', '', text)

    # Excluir etiquetas HTML sueltas
    text = re.sub(r'<[^>]+>', '', text)

    # Links markdown: conservar solo el texto visible [texto](url)
    text = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', text)

    if _company_report(page):
        # References, Markdown delimiters and link identifiers are not prose.
        text = re.sub(r"^ {0,3}\[[^\]\n]+\]:.*$", "", text, flags=re.MULTILINE)
        text = re.sub(r"\[([^\]]+)\]\[[^\]]*\]", r"\1", text)
        text = re.sub(r"(?<!\S)[#|>*_:~-]+(?!\S)", "", text)

    words = len(text.split())
    minutes = max(1, round(words / WORDS_PER_MINUTE))
    page.meta['reading_time'] = minutes


def on_page_content(html, page, config, **kwargs):
    if not _company_report(page):
        return html

    label = config["extra"].get("reader_ui", {}).get("reading_time_label", "Tiempo de lectura")
    minutes = page.meta["reading_time"]
    return (
        '<div class="s5-reading-meta s5-company-time">'
        f'<span>{escape(label)}</span><strong>{minutes} min</strong>'
        '</div>\n' + html
    )
