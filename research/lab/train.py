#!/usr/bin/env python3
"""Sole mutable experiment script. UNCONFIGURED. Always exits 2.

Agents may edit this file only after a human approves every gate in
research/program.md and replaces the human read-only harness. Until then
this script must not train, score, or append to results.tsv.
"""

from __future__ import annotations

import sys
from pathlib import Path

RESEARCH = Path(__file__).resolve().parents[1]
APPROVED_LINES = (
    "status: approved",
    "gate: open",
    "objective: approved",
    "metric: approved",
    "dataset: approved",
    "harness: approved",
    "time: approved",
    "memory: approved",
)


def gate_gaps() -> list[str]:
    program = RESEARCH / "program.md"
    if not program.is_file():
        return ["program.md is missing"]
    lines = {line.strip() for line in program.read_text(encoding="utf-8").splitlines()}
    return [item for item in APPROVED_LINES if item not in lines]


def raw_gap() -> str:
    raw = RESEARCH / "raw"
    if not raw.is_dir():
        return "research/raw is missing"
    names = sorted(
        p.name
        for p in raw.iterdir()
        if p.name != ".gitkeep" and not p.name.startswith(".")
    )
    if not names:
        return "no source files in research/raw"
    return "unconfigured script did not read raw entries: " + ", ".join(names)


def main() -> int:
    gaps = gate_gaps()
    gap_text = ", ".join(gaps) if gaps else "none, and this script still refuses"
    sys.stderr.write(
        "UNCONFIGURED: research/lab/train.py did not run an experiment.\n"
        f"Missing approval lines: {gap_text}.\n"
        f"{raw_gap()}.\n"
        "No training, no metric, no memory_gb value, no append to results.tsv.\n"
    )
    return 2


if __name__ == "__main__":
    sys.exit(main())
