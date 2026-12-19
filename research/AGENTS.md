# Research contract

This directory is the LLM Wiki and Autoresearch workspace. The repository root `AGENTS.md` still governs the Next.js app. This file governs `research/`.

Application code, routes, styles, and UI copy are out of scope for research cycles.

## Who may write

| Path | Writer | Rule |
| --- | --- | --- |
| `raw/` | Human | Read-only and immutable. Agents may read files already here. Agents must not create, edit, move, rename, delete, download, scrape, or copy sources into `raw/`. |
| `wiki/` | Agent | Read and write. Keep pages, `index.md`, and append-only `log.md` consistent. |
| `program.md` | Human | Read-only. Agents may read the gates and must not edit the file. |
| `lab/prepare.py` | Human | Read-only harness. Agents may read and run it. Agents must not modify it. |
| `lab/train.py` | Agent | The only mutable experiment script. |
| `lab/results.tsv` | Agent, append only | Untracked. Five tab-separated columns, in order: `commit`, `metric`, `memory_gb`, `status`, `description`. Never edit or delete an existing row. |
| `research-brief.md`, `findings.tsv`, `findings-log.md` | Nobody | Immutable provenance. Leave the bytes unchanged. |

`CLAUDE.md` is the single line `@AGENTS.md`.

## Evidence

Link wiki pages as `[[page-slug]]`. The slug is the filename without `.md`.

Cite an exact primary locator: a Bekker line or milestone, a Stephanus section, a page, a table, a figure, or the locator printed on the source that was opened. A title alone is not a locator.

Use these statuses:

- **KEEP** — only for a Tier-1 primary. Tier-1 means the original text, an ancient report that is the surviving witness for a lost formula, a peer-reviewed results section, or the authors' own stated definition in a peer-reviewed paper, with that evidence visible in a file under `raw/` opened for this claim. Stanford Encyclopedia pages, other encyclopedias, textbooks, abstracts alone, and search snippets do not qualify.
- **CONTESTED** — two high-grade primary sources directly contradict each other. Record both sides on the same page and keep both.
- **DROP** — the claim has no support in an opened Tier-1 source. Leave the dropped claim on the page so the history stays.
- **SUPERSEDED** — a later claim replaces an earlier one. Keep the old wording. Mark the new claim with `supersedes:<id>` and leave the previous claim in place.
- **LEGACY-UNVERIFIED** — a claim imported from `findings.tsv` or `findings-log.md` whose original was not reopened and is not in `raw/`. This is the status of every seeded legacy row. A legacy `kept`, `contested`, or `dropped` value is provenance. It is not a promotion to KEEP.

When the source file is absent, write `Raw: MISSING` on the page. Say so in the log. Do not fetch the source to fill the gap.

## Wiki

- `wiki/index.md` has these sections, in this order: Sources, Concepts, Entities, Syntheses. Sort entries inside each section by title.
- One page per source, concept, entity, or synthesis. Put it in the matching directory.
- Append to `wiki/log.md`. Do not edit earlier lines. Each line is:

`YYYY-MM-DD HH:MM | INGEST | target | summary`

The operation is `INGEST`, `QUERY`, or `LINT`. Timestamps are UTC, 24-hour, with no seconds. The target and the summary contain no `|`.

- A QUERY line records a question answered from the wiki. An INGEST line records a source or page brought in. A LINT line records a check.
- An answer that lacks a KEEP source stays unqualified. Do not fill a gap with a new number, quotation, page, or URL.

## Experiments

`program.md` stays `status: draft` and `gate: blocked` until a human approves every gate: objective, metric, dataset, harness, time, and memory.

While a gate is unapproved:

- Leave `lab/prepare.py` and `lab/train.py` fail-closed. Both exit 2 and say `UNCONFIGURED`.
- Do not run a study, fit a model, score a metric, or append a row to `lab/results.tsv`.
- Do not invent a metric, a `memory_gb` value, a commit result, or a dataset.
- Do not acquire or alter raw sources.

Changing `lab/train.py` is allowed only after those gates are approved and the human harness can evaluate the approved metric. The checked-in scripts exit 2 even if a later edit of `program.md` lists the gates as approved, until a human replaces the harness.

`lab/results.tsv` is gitignored (`lab/results.tsv` and `results.tsv` in `.gitignore`). A data row has exactly the five columns above. `commit` is the experiment revision. `metric` is the approved metric. `memory_gb` is memory measured for that run. `status` is the outcome the approved program names. `description` says what the run changed. No row is written from this blocked program.

## Git

Do not rewrite shared history, force-push, reset destructively, push `main`, or merge. Research commits stay on a review branch.

## Page shape

```markdown
# Title

- Slug: `page-slug`
- Type: source
- Evidence status: LEGACY-UNVERIFIED
- Raw: MISSING
- Provenance: `research/findings.tsv`

## Claims

### F001

- Wiki status: LEGACY-UNVERIFIED
- Legacy disposition: kept
- Locator: the exact legacy locator
```

Keep the legacy claim wording, locator, URL, tier label, and note. Record the legacy disposition beside the wiki status. For a CONTESTED pair, give each side the same full record.
