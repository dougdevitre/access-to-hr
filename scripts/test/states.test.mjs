// The states module (backlog #74): one file per state in states/, loaded by
// SKILL.md's state rule. Run: node --test scripts/test/states.test.mjs
//
// Checks:
//   - states/_template.md's level-2 headings are exactly the required list, in order
//   - every other state file (states/*.md except _template.md and README.md) has a
//     heading for each required name, under the heading rule below
//   - states/README.md lists the same required names
//   - SKILL.md tells Claude to load states/<state>.md, names each state file, and no
//     longer points to the old references/missouri-specific.md or kansas-specific.md
//   - scripts/build-skill-zip.sh packages states/ (so every state file is in the zip)
//   - check-mo-labels (and so scan-unledgered, which uses the same loadFiles) scans
//     every states/*.md, and every MO ledger fact that lists a state file still
//     appears in it
//
// HEADING RULE (documented in states/README.md): a required name is present when a
// level-2 or level-3 heading ("## " or "### ") starts with it, either at the start of
// the heading text or right after the first " — " (space, em dash, space). Case is
// ignored, and the name must end at a word boundary (the next character, if any, is
// not a letter or digit). "## Missouri — Minimum Wage" and
// "## Kansas — Minimum Wage and Overtime (K.S.A. 44-1201 et seq.)" count for
// "Minimum Wage"; "## Minimum Wages" and "#### Minimum Wage" do not.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { loadFiles } from "../check-mo-labels.mjs";

const root = new URL("../../", import.meta.url);
const read = (rel) => readFileSync(new URL(rel, root), "utf8");

export const REQUIRED = [
  "Minimum Wage",
  "Final Pay",
  "Public Records Clock",
  "Retention Source",
  "Civil-Rights Agency and Deadline",
  "OSHA State Plan Status",
  "Bargaining Law",
  "POST Agency",
  "Hotlines",
];

// Headings of level 2 or 3, outside fenced code blocks, as their text.
export function headings(text, levels = [2, 3]) {
  const out = [];
  let fence = false;
  for (const line of text.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    if (fence) continue;
    const m = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (m && levels.includes(m[1].length)) out.push(m[2]);
  }
  return out;
}

// Whether heading text satisfies a required name under the heading rule.
export function satisfies(heading, name) {
  const candidates = [heading];
  const at = heading.indexOf(" — ");
  if (at >= 0) candidates.push(heading.slice(at + 3));
  const want = name.toLowerCase();
  return candidates.some((c) => {
    const t = c.trim().toLowerCase();
    return t.startsWith(want) && !/[a-z0-9]/i.test(t.charAt(want.length));
  });
}

export const missingHeadings = (text) => REQUIRED.filter((name) => !headings(text).some((h) => satisfies(h, name)));

const stateFiles = readdirSync(new URL("states/", root))
  .filter((f) => f.endsWith(".md") && f !== "_template.md" && f !== "README.md")
  .sort()
  .map((f) => `states/${f}`);

test("the heading rule", () => {
  assert.ok(satisfies("Missouri — Minimum Wage", "Minimum Wage"));
  assert.ok(satisfies("Kansas — Minimum Wage and Overtime (K.S.A. 44-1201 et seq.)", "Minimum Wage"));
  assert.ok(satisfies("Minimum Wage", "Minimum Wage"));
  assert.ok(satisfies("Retention Source: Government Records Preservation Act", "Retention Source"));
  assert.ok(satisfies("Missouri — civil-rights agency and deadline", "Civil-Rights Agency and Deadline"), "case is ignored");
  assert.ok(!satisfies("Missouri — Minimum Wages", "Minimum Wage"), "the name ends at a word boundary");
  assert.ok(!satisfies("Missouri — Notes on Minimum Wage", "Minimum Wage"), "the name starts the heading or follows the first dash");
  assert.ok(!satisfies("Missouri: Minimum Wage", "Minimum Wage"), "only \" — \" separates a state label");
  assert.deepEqual(headings("# T\n\n## A\n\n### B\n\n#### C\n\n```\n## D\n```\n"), ["A", "B"], "levels 2 and 3, outside fences");
  assert.deepEqual(missingHeadings("## X — Minimum Wage\n"), REQUIRED.slice(1));
});

test("states/_template.md's level-2 headings are exactly the required list, in order", () => {
  assert.deepEqual(headings(read("states/_template.md"), [2]), REQUIRED);
});

test("states/README.md lists the required headings", () => {
  const readme = read("states/README.md");
  for (const name of REQUIRED) assert.match(readme, new RegExp(`^\\d+\\. ${name}$`, "m"), `README should list "${name}"`);
});

test("every state file has each required heading", () => {
  assert.ok(stateFiles.includes("states/missouri.md") && stateFiles.includes("states/kansas.md"), stateFiles.join(", "));
  for (const f of stateFiles) assert.deepEqual(missingHeadings(read(f)), [], `${f} is missing required headings`);
});

test("SKILL.md loads states/<state>.md, names each state file, and drops the old paths", () => {
  const skill = read("SKILL.md");
  assert.match(skill, /states\/<state>\.md/, "the state rule must name states/<state>.md");
  assert.match(skill, /If states\/<state>\.md exists/, "the state rule must load the file when it exists");
  assert.match(skill, /check your state's equivalent/, "the no-file fallback must say check your state's equivalent");
  for (const f of [...stateFiles, "states/README.md"]) assert.ok(skill.includes(f), `SKILL.md should name ${f}`);
  assert.doesNotMatch(skill, /missouri-specific|kansas-specific/);
});

test("build-skill-zip.sh packages states/ and checks the states/ paths SKILL.md names", () => {
  const sh = read("scripts/build-skill-zip.sh");
  const list = (name) => (sh.match(new RegExp(`^${name}=\\(([^)]*)\\)`, "m")) ?? [, ""])[1].split(/\s+/);
  assert.ok(list("INCLUDE").includes("states"), "INCLUDE must list states");
  assert.ok(list("LINKED_DIRS").includes("states"), "LINKED_DIRS must list states");
});

test("check-mo-labels and scan-unledgered scan every states/*.md", async () => {
  const files = await loadFiles(new URL(".", root).pathname);
  const onDisk = readdirSync(new URL("states/", root)).filter((f) => f.endsWith(".md")).map((f) => `states/${f}`);
  for (const f of onDisk) assert.ok(files.has(f), `${f} must be scanned`);
});

test("ledger facts that list a state file name a real path", () => {
  const ledger = JSON.parse(read("facts/ledger.json"));
  const stale = ledger.facts.flatMap((f) => f.files.filter((p) => /(missouri|kansas)-specific/.test(p)).map((p) => `${f.id}: ${p}`));
  assert.deepEqual(stale, []);
  const inMissouri = ledger.facts.filter((f) => f.files.includes("states/missouri.md"));
  assert.ok(inMissouri.length > 0);
});

test("workflows that stage the skill folder by hand copy states/ along with references/", () => {
  for (const wf of ["skill-references.yml", "release.yml"]) {
    const text = read(`.github/workflows/${wf}`);
    for (const line of text.split("\n").filter((l) => /cp -r .*\breferences\b/.test(l))) {
      assert.match(line, /\bstates\b/, `${wf}: ${line.trim()} must copy states/`);
    }
  }
});
