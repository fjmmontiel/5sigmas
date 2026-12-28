import json
import unittest
from unittest.mock import patch

from scripts.company_video_transitions import check_timing, pins


class CompanyVideoTransitionTest(unittest.TestCase):
    def test_pins_are_unique_and_company_only(self):
        for path in ("series/example.md", "analisis-de-empresas/../../a.md",
                     "analisis-de-empresas/sp500/test.md\n" + "0" * 64 + "  analisis-de-empresas/sp500/test.md"):
            with self.subTest(path=path), self.assertRaises(AssertionError):
                pins("1" * 64 + "  " + path)

    def test_chapters_match_video_cues_and_transcript(self):
        chapters = [{"name": f"Expansión & 計画 {i}", "start": i, "end": i + 1} for i in range(12)]
        meta = {"video_duration": "PT12S", "video_chapters": chapters}
        captions = "WEBVTT\n\n"
        transcript = ""
        for i in range(12):
            title = f"Expansión &amp; 計画 {i}"
            captions += f"00:00:{i:02}.000 --> 00:00:{i + 1:02}.000\n{title}\n説明\n\n"
            transcript += f"<h3>00:{i:02} — {title}</h3>\n<p>説明</p>\n"
        stream = dict(codec_name="h264", width=1920, height=1080, r_frame_rate="30/1",
                      nb_frames="360", duration="12.000000")
        with patch("subprocess.check_output", return_value=json.dumps({"streams": [stream]})):
            check_timing(meta, "example.mp4", captions, transcript)
            for changed, vtt, text in (
                (dict(meta, video_duration="PT11S"), captions, transcript),
                (meta, captions.replace("00:00:11.000", "00:00:10.999", 1), transcript),
                (meta, captions.replace("計画", "収入", 1), transcript),
                (meta, captions, transcript.replace("説明", "欠落", 1)),
            ):
                with self.assertRaises(AssertionError):
                    check_timing(changed, "example.mp4", vtt, text)
