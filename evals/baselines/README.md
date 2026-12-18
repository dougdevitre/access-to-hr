# Eval baselines

One file per release, `<version>.json`, generated from `evals/results/<version>.json`:

```bash
node scripts/eval-gate.mjs summarize evals/results/<version>.json --out evals/baselines/<version>.json
```

It holds the pass rate (pass = 1, partial and fail = 0) overall and per category, each eval's
final result, and the safety evals' run-by-run results. The release workflow regenerates it
from the results and fails if the committed file differs, so never edit a baseline by hand.
The release gate compares a tag's baseline with the most recent earlier one by version order
([../README.md](../README.md), "Release gate").

No baseline has been recorded yet: the first graded release creates the first one.
