"""Company batches must fall back to full QA on any unrelated change."""
import unittest
from unittest.mock import patch

from scripts.publish_company_videos import VIDEO_PATH
from scripts.ci_company import companies, RECEIPT, ROOT


class CompanyScopeTests(unittest.TestCase):
    def scope(self, extra=None, exists=True, base="a" * 40):
        files = {"docs/" + ROOT + "14_iag.md": ("", ""), **(extra or {})}

        def git(command, text):
            if command[1] == "diff":
                return "\0".join(files) + "\0"
            rev, path = command[-1].split(":")
            return files[path][rev == "HEAD"]

        with patch("subprocess.check_output", git), patch("pathlib.Path.is_file", return_value=exists), \
                patch("pathlib.Path.read_text", return_value="assets/images/iag/photo.jpg"):
            return companies(base)

    def test_international_markets(self):
        names = ["apac/tsmc", "latam/vale"]
        self.assertEqual(self.scope({"docs/" + ROOT + n + ".md": ("", "") for n in names}),
                         ["14_iag", *names])
        for prefix in ("", "en/"):
            for name in names:
                self.assertIsNotNone(VIDEO_PATH.fullmatch(prefix + ROOT + name + "-video.mp4"))
            for name in ("asia/tsmc", "apac/../tsmc", "latam/other/vale", "other/vale"):
                self.assertIsNone(VIDEO_PATH.fullmatch(prefix + ROOT + name + "-video.mp4"))
                self.assertEqual(self.scope({"docs/" + ROOT + name + ".md": ("", "")}), [])

    def test_batch(self):
        self.assertEqual(self.scope({
            "locales/en/" + ROOT + "europa/abb.md": ("", ""),
            "docs/assets/images/iag/photo.jpg": ("", ""),
            "locales/en/manifest.yml": ("published_files: []", f"published_files: [{ROOT}14_iag-video.jpg]"),
            "locales/en/media.yml": ("{}", f"{ROOT}14_iag.md: {{}}"),
            RECEIPT: ("", f"{'a'*64}  en/{ROOT}14_iag-video.mp4"),
            "scripts/test_video_schema_contract.py": (
                "EXPECTED_VIDEO_LOCALE_SURFACES = 354", "EXPECTED_VIDEO_LOCALE_SURFACES = 356"),
        }), ["14_iag", "europa/abb"])

    def test_incomplete_or_manual(self):
        self.assertEqual(self.scope(exists=False), [])
        self.assertEqual(self.scope(base=""), [])

    def test_mixed_changes(self):
        for path in [
            "overrides/main.html", "docs/" + ROOT + "index.md", "docs/assets/images/other.jpg",
            "docs/" + ROOT + "14_iag-video-extra.html", "scripts/ci_company.py", RECEIPT,
            "scripts/test_video_schema_contract.py", "scripts/publish_company_videos.py",
            "locales/en/media.yml", "locales/en/manifest.yml",
        ]:
            with self.subTest(path=path):
                self.assertEqual(self.scope({path: ("published_files: []", "published_files: [other]")}), [])
