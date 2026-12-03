#!/usr/bin/env python3
"""Select and run focused browser validators against the shared PR preview."""

from __future__ import annotations

import json
import os
import re
import subprocess


def topic_paths(article: str, snippet: str) -> tuple[str, ...]:
    return (
        f"docs/temas/{article}.md",
        f"docs/snippets/temas/{snippet}.html",
        f"locales/en/temas/{article}.md",
        f"locales/en/snippets/temas/{snippet}.html",
        f"locales/en/snippets/temas/{snippet}.i18n.json",
    )


# A change to a validator runs its entire group, as in the original workflows.
CHECK_GROUPS = {
    ("scripts/validate_english_energy_ch2_bottlenecks.mjs",): (
        "locales/en/snippets/ia-pib-bienestar-energia/02-cuellos-botella.*",
        "locales/en/series/ia-pib-bienestar-energia/02-ia-tecnologia-electrica.md",
        "locale_main.py",
    ),
    ("scripts/validate_english_reasoning_ch1.mjs",): (
        "locales/en/snippets/modelos-razonadores/01-*",
        "locale_main.py",
    ),
    (
        "scripts/validate_english_reasoning_ch2.mjs",
        "scripts/validate_english_reasoning_ch2_cot.mjs",
        "scripts/validate_english_reasoning_ch2_failure_types.mjs",
        "scripts/validate_english_reasoning_ch2_spec_gaming.mjs",
    ): (
        "locales/en/snippets/modelos-razonadores/02-*",
        "locales/en/snippets/modelos-razonadores/05-specification-gaming*",
        "locales/en/series/modelos-razonadores/02-fallos.md",
        "locale_main.py",
    ),
    ("scripts/validate_english_reasoning_ch3.mjs",): (
        "locales/en/snippets/modelos-razonadores/03-*",
        "locales/en/series/modelos-razonadores/03-test-time-compute.md",
        "locale_main.py",
    ),
    ("scripts/validate_english_reasoning_ch4.mjs",): (
        "locales/en/snippets/modelos-razonadores/04-*",
        "locales/en/series/modelos-razonadores/04-latencia-streaming.md",
        "locale_main.py",
    ),
    ("scripts/validate_english_reasoning_ch5.mjs",): (
        "locales/en/snippets/modelos-razonadores/05-*",
        "locales/en/series/modelos-razonadores/05-riesgos.md",
        "locale_main.py",
    ),
    ("scripts/validate_agent_autonomy_visual.mjs",): topic_paths(
        "agentes-ia", "agent-autonomy-spectrum",
    ),
    ("scripts/validate_evaluation_benchmark_contamination_visual.mjs",): topic_paths(
        "evaluacion-modelos", "evaluation-benchmark-contamination",
    ),
    ("scripts/validate_evaluation_human_protocol_visual.mjs",): topic_paths(
        "evaluacion-modelos", "evaluation-human-protocol",
    ),
    ("scripts/validate_evaluation_offline_online_visual.mjs",): topic_paths(
        "evaluacion-modelos", "evaluation-offline-online",
    ),
    ("scripts/validate_evaluation_uncertainty_visual.mjs",): topic_paths(
        "evaluacion-modelos", "evaluation-uncertainty",
    ),
    ("scripts/validate_evaluation_verifier_visual.mjs",): topic_paths(
        "evaluacion-modelos", "evaluation-verifier-routing",
    ),
    ("scripts/validate_prompt_injection_taxonomy_visual.mjs",): topic_paths(
        "prompt-injection", "prompt-injection-taxonomy",
    ),
    ("scripts/validate_reasoning_evaluation_visual.mjs",): topic_paths(
        "razonamiento", "reasoning-evaluation",
    ),
    ("scripts/validate_reasoning_evidence_surfaces_visual.mjs",): topic_paths(
        "razonamiento", "reasoning-evidence-surfaces",
    ),
    ("scripts/validate_reasoning_latency_visual.mjs",): topic_paths(
        "razonamiento", "reasoning-latency-clocks",
    ),
    ("scripts/validate_reasoning_verifier_visual.mjs",): topic_paths(
        "razonamiento", "reasoning-verifier-signal",
    ),
    ("scripts/validate_transformer_attention_cost_visual.mjs",): topic_paths(
        "transformer", "transformer-attention-cost",
    ),
    ("scripts/validate_transformer_rnn_attention_visual.mjs",): topic_paths(
        "transformer", "transformer-rnn-vs-attention",
    ),
    ("scripts/validate_voice_architecture_article.mjs",): (
        "docs/articulos-tecnicos/voice-agent-architectures.md",
        "locales/en/articulos-tecnicos/voice-agent-architectures.md",
        "docs/snippets/articulos-tecnicos/voice-arch-*.html",
        "locales/en/snippets/articulos-tecnicos/voice-arch-*",
    ),
}


def path_pattern(pattern: str) -> re.Pattern[str]:
    # GitHub's single '*' stays within one path segment; '**' may cross '/'.
    return re.compile(
        re.escape(pattern)
        .replace(r"\*\*/", "(?:.*/)?")
        .replace(r"\*\*", ".*")
        .replace(r"\*", "[^/]*")
    )


def selected_checks(files: list[str], *, full: bool = False) -> list[str]:
    full = full or "scripts/ci_focused_checks.py" in files
    selected = []
    for checks, paths in CHECK_GROUPS.items():
        patterns = [path_pattern(pattern) for pattern in (*checks, *paths)]
        if full or any(pattern.fullmatch(path) for pattern in patterns for path in files):
            selected.extend(checks)
    return selected


def main() -> int:
    checks = json.loads(os.environ["S5_FOCUSED_CHECKS"])
    known_checks = {check for group in CHECK_GROUPS for check in group}
    if not isinstance(checks, list) or not all(
        isinstance(check, str) and check in known_checks for check in checks
    ):
        raise SystemExit("S5_FOCUSED_CHECKS must be a JSON list of known validator paths")

    failed = False
    for check in checks:
        print(f"::group::{check}", flush=True)
        result = subprocess.run(["node", check], check=False)
        print("::endgroup::", flush=True)
        if result.returncode:
            print(f"::error title={check}::Validator exited with status {result.returncode}", flush=True)
            failed = True
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
