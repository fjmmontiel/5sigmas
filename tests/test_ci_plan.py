"""Regression cases for scoping the approved native playback matrix."""

import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))

from ci_plan import needs_video_batch, plan
from ci_focused_checks import selected_checks


class NativeVideoBatchTests(unittest.TestCase):
    def test_isolated_bilingual_company_change_skips_matrix(self):
        files = [
            "docs/analisis-de-empresas/index.md",
            "locales/en/analisis-de-empresas/index.md",
            "docs/stylesheets/company-catalogue.css",
            "docs/assets/javascripts/company-catalogue.js",
            "overrides/company-catalogue.html",
            "overrides_locale/company-catalogue.html",
        ]
        self.assertFalse(needs_video_batch(files, "auto"))
        self.assertTrue(plan(files, "auto")["core"])
        self.assertTrue(plan(files, "auto")["english"])
        self.assertTrue(plan(files, "auto")["locale"])

    def test_unknown_video_or_shared_file_in_mixed_change_runs_matrix(self):
        for path in [
            "docs/analisis-de-empresas/video.mp4",
            "docs/series/company.md",
            "overrides/main.html",
            "hooks/video_embed.py",
            "docs/assets/javascripts/reader-navigation.js",
            "mkdocs.en.yml",
            "unclassified.txt",
        ]:
            with self.subTest(path=path):
                self.assertTrue(
                    needs_video_batch(["docs/analisis-de-empresas/index.md", path], "auto")
                )

    def test_empty_and_manual_diffs_run_matrix(self):
        self.assertTrue(needs_video_batch([], "auto"))
        self.assertTrue(needs_video_batch([], "full"))
        self.assertTrue(needs_video_batch(["docs/meta/about.md"], "core"))

    def test_focused_checks_keep_their_own_routing(self):
        previous_workflow_paths = ["docs/temas/evaluacion-modelos.md"]
        selected = selected_checks(previous_workflow_paths)
        self.assertIn("scripts/validate_evaluation_uncertainty_visual.mjs", selected)
        self.assertNotIn("scripts/validate_transformer_attention_cost_visual.mjs", selected)
        self.assertEqual(selected_checks(["docs/analisis-de-empresas/index.md"]), [])


    def test_manual_and_shared_changes_keep_chapter_coverage(self):
        for suite in ("full", "reader", "core", "series", "owner", "english", "locale", "tools"):
            self.assertTrue(needs_video_batch([], suite), suite)
        self.assertFalse(needs_video_batch(["locales/en/tools/model-price-performance.md"], "auto"))
        self.assertTrue(needs_video_batch(["locales/en/series/llms/intro.md"], "auto"))

    def test_planner_exports_routing_to_actions(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "actions-output"
            subprocess.run(
                [sys.executable, "scripts/ci_plan.py", "--suite", "full", "--github-output", str(output)],
                cwd=Path(__file__).resolve().parents[1],
                capture_output=True,
                check=True,
            )
            outputs = dict(line.split("=", 1) for line in output.read_text().splitlines())
        self.assertEqual(outputs["native_video_batch"], "true")
        self.assertEqual(json.loads(outputs["focused"]), selected_checks([], full=True))


if __name__ == "__main__":
    unittest.main()
