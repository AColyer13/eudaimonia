# Research program

status: draft
gate: blocked
objective: unapproved
metric: unapproved
dataset: unapproved
harness: unapproved
time: unapproved
memory: unapproved

This file is human read-only. Agents must not edit it.

The eight lines above are the gates. `lab/prepare.py` and `lab/train.py` exit 2 while any gate is unapproved, and the checked-in harness still exits 2 after the gates change until a human replaces that harness. No experiment, metric, or `memory_gb` value is authorized from this draft.

## Gates

| Gate | State | What is missing |
| --- | --- | --- |
| Objective | unapproved | A human has not approved a research objective. |
| Metric | unapproved | No metric is defined. |
| Dataset | unapproved | `raw/` has no source files. |
| Harness | unapproved | `lab/prepare.py` is an UNCONFIGURED fail-closed harness. |
| Time | unapproved | No time budget. |
| Memory | unapproved | No memory budget. |

## Blockers

- Objective, metric, dataset, harness, time, and memory are unapproved.
- `raw/` has no primary texts or papers. Agents must not acquire or alter raw sources.
- Every claim seeded into `wiki/` is LEGACY-UNVERIFIED. None is KEEP.
- `lab/results.tsv` may contain the five-column header only. Data rows are not authorized.
- The immutable brief tells a later cycle not to create this file. The brief was not edited. This draft exists so the harness has a program to refuse, and it stays blocked.

## Legacy context

`research-brief.md`, `findings.tsv`, and `findings-log.md` are immutable provenance for a writer of the Eudaimonia pages. The eight questions in the brief are not an approved objective, dataset, or metric.

## Results file

`lab/results.tsv` is append-only and gitignored. Tab-separated columns, in order:

`commit`, `metric`, `memory_gb`, `status`, `description`

A future approved run appends one row. It does not edit earlier rows.
