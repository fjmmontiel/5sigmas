import unittest

from scripts.verify_approved_video_batch_release import TITLE_CORRECTIONS, verify_protected_media


class ProtectedMediaTest(unittest.TestCase):
    def test_only_exact_forward_title_changes(self):
        self.assertEqual(set(TITLE_CORRECTIONS), {
            'analisis-de-empresas/30_acerinox.md',
            'analisis-de-empresas/34_colonial.md',
        })
        for path, (original, corrected) in TITLE_CORRECTIONS.items():
            before = {'video_title': original, 'video': 'video.mp4'}
            after = dict(before, video_title=corrected)
            verify_protected_media({path: before}, {path: after}, ())
            verify_protected_media({path: after}, {path: after}, ())
            for key, old, new in [
                (path, after, before),
                (path, before, dict(after, video_title='Unexpected')),
                (path, dict(before, video_title='Unknown'), after),
                (path, before, dict(after, video='changed.mp4')),
                (path, before, dict(after, video_summary='New field')),
                (path, before, {'video_title': corrected}),
                ('other.md', before, after),
            ]:
                with self.subTest(key=key, old=old, new=new), self.assertRaises(AssertionError):
                    verify_protected_media({key: old}, {key: new}, ())
            with self.assertRaises(AssertionError):
                verify_protected_media({path: before}, {}, ())
