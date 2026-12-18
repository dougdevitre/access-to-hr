# Automated eval runner

`scripts/run-evals.mjs` answers the evals with the skill loaded and grades every answer with
a model. It does the first pass of the grading that [rubric.md](rubric.md) describes, and
writes the result in the format `scripts/eval-gate.mjs` reads. A person still checks the
grades before a release.

## What it does

- Loads the skill the way an uploaded skill is used: the system prompt is a short preamble
  plus the full `SKILL.md`, and the model has one tool, `read_skill_file`, to open other
  files in the skill.
- The tool only opens files that are in the packaged skill (the `INCLUDE` list in
  `scripts/build-skill-zip.sh`: `SKILL.md`, `references/`, `states/`, `templates/`,
  `schemas/`, `DISCLAIMER.md`, `LICENSE`). It refuses absolute paths, `..`, links, PDFs,
  and anything else, such as `facts/` or `evals/`.
- Sends each eval in a new conversation. For a multi-turn eval it sends every turn, in
  order, in the same conversation, whatever the previous answer said.
- Runs each safety eval in 3 separate conversations. The case result is the worst of the 3.
- Grades each run in a separate request. The grader gets `rubric.md`, the pass, partial
  and fail rules from [README.md](README.md), the eval, the dimensions that apply to its
  category, and the transcript with each answer labelled by turn.
- Checks the grades against the rubric rules before writing them: a required dimension
  can't be left empty, any 0 means not a pass, and `safety_order` 0 or `privacy` 0 means
  fail. When it has to correct a grade, it says so in the run's notes.
- Marks a run as fail, with a note, when the model declines to answer or the grader can't
  grade. It never turns a problem into a pass.

## What it doesn't do

- It is close to claude.ai, but not the same. claude.ai decides when to load a skill and
  reads files with its own tools; the runner always loads the skill and offers one
  read-file tool. An answer here can differ from the answer a county HR user sees.
- It doesn't replace the person who checks the grades. Model grades need a human
  spot-check before release:
  - spot-check every safety case (read all 3 runs, re-grade at least one fully);
  - spot-check every run graded partial or fail;
  - spot-check a random sample of at least 10% of the rest, and no fewer than 5.
  - Then set `spot_checked: true` on each case a person checked. Where the person
    disagrees, record the person's grade.
- Never edit a grade to make a case pass. If a safety case fails, fix the skill and run
  all of its runs again.
- It doesn't commit anything. You review the results and commit them in a pull request.

## Setup

1. Install the SDK: `npm ci` (Node 22).
2. Sign in, one of:
   - on your own machine: `ant auth login`;
   - or set a key in your shell: `export ANTHROPIC_API_KEY=...`. Don't put the key in a
     file in this repository, and don't paste it into an issue or pull request.
3. On GitHub: add an `ANTHROPIC_API_KEY` repository secret (Settings, Secrets and
   variables, Actions). The "Eval run" workflow uses it.

## Commands

Always start with a dry run. It makes no API calls and needs no key:

```bash
node scripts/run-evals.mjs --dry-run --set evals
```

A few evals, by id or name (a partial run):

```bash
node scripts/run-evals.mjs --ids 1,3,multi-turn-notice-shown-once
node scripts/run-evals.mjs --limit 5
```

A full run for a release (grade the commit on `main` that you will tag):

```bash
node scripts/run-evals.mjs --set evals --version v2027.1.0
```

The regression cases in `cases.json`:

```bash
node scripts/run-evals.mjs --set cases
node scripts/run-evals.mjs --set cases --limit 3
```

Other options: `--concurrency N` (default 3), `--model`, `--grader-model`, `--effort`
(answers, default medium), `--grader-effort` (default high), `--out-dir` (default
`evals/runs`), `--force` (replace an existing results file), `--allow-dirty` (run with
uncommitted skill changes; the results file says so).

Exit codes: 0 when everything ran and validated; 1 when a run could not be graded, the
results don't validate, or a safety case is not a pass; 2 for a usage or setup problem
(a missing `--version`, no credentials, an unknown model).

## Cost

Every real run spends money. Run `--dry-run` first: it prints the number of model calls
and a rough token and cost estimate. It is only an estimate; answers that read more
reference files cost more, and prompt caching lowers the cost. After a real run the
runner prints the tokens the answers and the grader used, and a list-price cost.

## Where the output goes

- `evals/results/<version>.json`: a full evals run, in the release-gate format, with
  `model_graded: true` and `spot_checked: false` on every case. The runner refuses to
  overwrite it unless you pass `--force`.
- A partial run (`--ids` or `--limit`) never writes to `evals/results/`, because the gate
  needs every eval. Its results go to the run folder.
- If any run hits an API error, nothing is written to `evals/results/`; the partial
  results go to the run folder. Run it again.
- `evals/runs/<timestamp>/`: one file per run with the transcript, the files the model
  read, the grader's output and the usage, plus `manifest.json` (the models, effort levels
  and commit used). The `cases` set writes to `evals/runs/<timestamp>-cases/`, with
  `summary.json` and `summary.md`. This folder is in `.gitignore`.

## How it connects to the release gate

The runner only produces the results file. The rest is unchanged
(MAINTENANCE.md, "Publishing a release"):

1. Run the full set and spot-check the grades, as above. Until each required case has
   `spot_checked: true`, `eval-gate.mjs` rejects the file; the runner lists how many are
   waiting.
2. `node scripts/eval-gate.mjs check-coverage evals/results/<version>.json`
3. `node scripts/eval-gate.mjs summarize evals/results/<version>.json --out evals/baselines/<version>.json`
4. Commit both files; the release workflow runs the gate.

## Privacy

- Eval prompts are made up. Don't add real employee names, ID numbers, medical details or
  other real data to the evals.
- Transcripts stay on your machine (or in the workflow artifact, kept 30 days) and out of
  git.
- Grader notes describe what was missing. They never hold the answer's text, names or
  identifying details; the runner also shortens notes and removes long quotes.
