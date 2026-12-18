#!/usr/bin/env python3
"""Check that the skill's reference files and SKILL.md agree, and report how
current the reference content is.

Errors (exit 1), because the skill breaks without these:
  - a references/*.md or states/*.md path named in SKILL.md, a reference file or a state
    file does not exist
  - a file in references/ is not listed in SKILL.md, so the skill never loads it
  - a file in states/ (other than _template.md) is not listed in SKILL.md
  - evals/cases.json (if present) is invalid, or a case points to a missing reference file

Warnings (shown in the job, never fail the run), because they track content work:
  - a reference file has no "Checked YYYY-MM-DD." line
  - a reference file's "Checked" date is more than MAX_AGE_DAYS old
  - a reference file still holds [VERIFY: ...] placeholders

Usage: check-skill-references.py [repo-root]
On GitHub Actions, warnings become annotations and a table goes to the job summary.
"""
from __future__ import annotations

import datetime as dt
import os
import re
import sys
from pathlib import Path

MAX_AGE_DAYS = 365
REF_PATH = re.compile(r"(?:references|states)/[A-Za-z0-9_-]+\.md")
# states/_template.md is the skeleton for a new state, not a file the skill loads.
STATE_UNLISTED_OK = {"states/_template.md"}
# references/fact-index.md is generated from facts/ledger.json by
# scripts/build-fact-index.mjs: it carries each fact's own verified date and has
# no "Checked" line, and its freshness is the ledger's (check-facts.mjs), so the
# freshness report skips it. It must still be listed in SKILL.md like any other
# reference file.
GENERATED = {"references/fact-index.md"}
CHECKED = re.compile(r"^Checked (\d{4}-\d{2}-\d{2})\.?\s*$", re.M)
VERIFY = re.compile(r"\[VERIFY:(?!\s*\.\.\.)")
IN_ACTIONS = os.environ.get("GITHUB_ACTIONS") == "true"


def annotate(level: str, file: str, msg: str) -> None:
    if IN_ACTIONS:
        print(f"::{level} file={file}::{msg}")
    else:
        print(f"{level.upper()}: {file}: {msg}")


def main() -> int:
    root = Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
    skill = root / "SKILL.md"
    ref_dir = root / "references"
    if not skill.is_file() or not ref_dir.is_dir():
        print(f"{root}: needs SKILL.md and a references/ folder")
        return 1

    skill_text = skill.read_text(encoding="utf-8")
    ref_files = sorted(p for p in ref_dir.glob("*.md"))
    state_dir = root / "states"
    state_files = sorted(state_dir.glob("*.md")) if state_dir.is_dir() else []
    on_disk = {f"references/{p.name}" for p in ref_files} | {f"states/{p.name}" for p in state_files}
    listed_in_skill = set(REF_PATH.findall(skill_text))

    errors = 0

    # 1. Every path that is named somewhere must exist.
    sources = [skill, *ref_files, *state_files]
    for src in sources:
        rel = src.relative_to(root).as_posix()
        for ref in sorted(set(REF_PATH.findall(src.read_text(encoding="utf-8")))):
            if ref not in on_disk:
                annotate("error", rel, f"points to {ref}, which does not exist")
                errors += 1

    # 2. Every reference file must be reachable from SKILL.md.
    for ref in sorted(on_disk - listed_in_skill - STATE_UNLISTED_OK):
        annotate("error", ref, "is not listed in SKILL.md, so the skill never loads it")
        errors += 1

    # 2b. Eval cases (if present) must be well formed and point to real files.
    evals = root / "evals" / "cases.json"
    if evals.is_file():
        import json
        rel_e = "evals/cases.json"
        try:
            cases = json.loads(evals.read_text(encoding="utf-8")).get("cases", [])
        except json.JSONDecodeError as e:
            annotate("error", rel_e, f"is not valid JSON: {e}")
            errors += 1
            cases = []
        seen_ids = set()
        for i, case in enumerate(cases):
            cid = case.get("id") or f"#{i}"
            for key in ("id", "prompt", "must_include"):
                if not case.get(key):
                    annotate("error", rel_e, f"case {cid}: missing {key}")
                    errors += 1
            if cid in seen_ids:
                annotate("error", rel_e, f"duplicate case id {cid}")
                errors += 1
            seen_ids.add(cid)
            for ref in case.get("expected_references", []):
                if ref not in on_disk:
                    annotate("error", rel_e, f"case {cid}: {ref} does not exist")
                    errors += 1

    # 3. Freshness and open placeholders (warnings only).
    today = dt.date.today()
    rows = []
    for p in [*ref_files, *(q for q in state_files if q.name not in ("_template.md", "README.md"))]:
        rel = p.relative_to(root).as_posix()
        if rel in GENERATED:
            continue
        text = p.read_text(encoding="utf-8")
        verify = len(VERIFY.findall(text))
        dates = CHECKED.findall(text)
        checked = max(dates) if dates else ""
        status = "ok"
        if not checked:
            status = "no Checked date"
            annotate("warning", rel, 'has no "Checked YYYY-MM-DD." line; add one after verifying its facts')
        else:
            try:
                age = (today - dt.date.fromisoformat(checked)).days
            except ValueError:
                age = None
                status = "bad date"
                annotate("warning", rel, f'"Checked {checked}" is not a valid date')
            if age is not None and age > MAX_AGE_DAYS:
                status = f"stale ({age} days)"
                annotate("warning", rel, f"last checked {checked}, more than {MAX_AGE_DAYS} days ago")
        if verify:
            annotate("warning", rel, f"has {verify} open [VERIFY] placeholder(s)")
            if status == "ok":
                status = "open VERIFY items"
        rows.append((rel, checked or "—", verify, status))

    total_verify = sum(r[2] for r in rows)
    undated = sum(1 for r in rows if r[1] == "—")
    summary = [
        "## Skill reference check",
        "",
        f"- Reference and state files: **{len(rows)}**",
        f"- Structural errors: **{errors}**",
        f"- Files without a Checked date: **{undated}**",
        f"- Open `[VERIFY]` placeholders: **{total_verify}**",
        "",
        "| File | Checked | Open VERIFY | Status |",
        "|---|---|---:|---|",
        *[f"| `{r[0]}` | {r[1]} | {r[2]} | {r[3]} |" for r in rows],
        "",
    ]
    out = os.environ.get("GITHUB_STEP_SUMMARY")
    if out:
        with open(out, "a", encoding="utf-8") as fh:
            fh.write("\n".join(summary) + "\n")
    else:
        print("\n".join(summary))

    if errors:
        print(f"{errors} structural error(s): fix the paths above.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
