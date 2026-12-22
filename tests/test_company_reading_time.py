from types import SimpleNamespace
import unittest

from hooks.direct_reader_navigation import on_page_content
from hooks.reading_time import on_page_markdown


class CompanyReadingTimeTest(unittest.TestCase):
    def render(self, path, source, lang):
        ui = {"reading_time_label": "Reading time"} if lang == "en" else {}
        config = {"theme": {"language": lang}, "extra": {"reader_ui": ui}}
        page = SimpleNamespace(file=SimpleNamespace(src_uri=path, content_string=source), meta={})
        if lang == "es":
            on_page_markdown("expanded javascript " * 3000, page)
        return on_page_content("<h1>Title</h1>", page, config)

    def test_company_reports_use_source_prose_only(self):
        filler = "hidden " * 600
        source = (
            f"---\ntitle: {filler}\n---\n"
            f"<details>{filler}</details>\n{{{{ include_html('chart.html') }}}}\n"
            f"```\n{filler}\n```\n[doc]: https://example.com {filler}\n"
            + "word " * 460
        )
        for path, lang, label in [
            ("01_inditex", "es", "Tiempo de lectura"),
            ("europa/asml", "en", "Reading time"),
            ("sp500/disney", "es", "Tiempo de lectura"),
        ]:
            html = self.render(f"analisis-de-empresas/{path}.md", source, lang)
            self.assertIn(f"<span>{label}</span><strong>2 min</strong>", html)
            self.assertLess(html.index(label), html.index("<h1>"))

    def test_no_catalogue_or_unrelated_badge(self):
        for path in ["analisis-de-empresas/index.md", "series/example.md", "index.md"]:
            for lang in ("es", "en"):
                self.assertEqual(self.render(path, "word", lang), "<h1>Title</h1>")
