// Tests for scripts/build-skill-zip.sh, the install file people upload to claude.ai.
// Run: node --test scripts/test/build-zip.test.mjs
//
// The build script always writes dist/<name>.zip under the tree it lives in,
// so each build runs in its own temp copy of the repo's packaging inputs; the
// working tree's dist/ is never touched. Checks:
//   - two independent builds are byte-identical (same sha256), as the script promises
//   - the zip holds exactly one top-level folder, named after the skill
//   - that folder holds SKILL.md, every file in references/, states/, templates/ and templates/job-aids/, DISCLAIMER.md and LICENSE
//   - no dotfiles (or anything under a dot-directory) are packaged
// Skipped only when the `zip` program is not installed.

import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, cp, rm, readFile, readdir, access } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";

const root = new URL("../../", import.meta.url).pathname;
const hasZip = spawnSync("sh", ["-c", "command -v zip"], { encoding: "utf8" }).status === 0;
// Everything build-skill-zip.sh reads.
const INPUTS = ["SKILL.md", "references", "states", "templates", "schemas", "DISCLAIMER.md", "LICENSE",
  "scripts/build-skill-zip.sh", ".github/scripts/check-skill-frontmatter.py"];

const exists = (p) => access(p).then(() => true, () => false);

async function buildInCopy() {
  const dir = await mkdtemp(join(tmpdir(), "skill-zip-"));
  for (const item of INPUTS) {
    if (await exists(join(root, item))) await cp(join(root, item), join(dir, item), { recursive: true });
  }
  const res = spawnSync("bash", [join(dir, "scripts/build-skill-zip.sh")], { cwd: dir, encoding: "utf8" });
  assert.equal(res.status, 0, `build failed:\n${res.stderr}\n${res.stdout}`);
  const name = (await readFile(join(root, "SKILL.md"), "utf8")).match(/^name:\s*(\S+)/m)[1];
  const zip = join(dir, "dist", `${name}.zip`);
  return { dir, name, zip, sha: createHash("sha256").update(await readFile(zip)).digest("hex") };
}

test("build-skill-zip.sh is reproducible and packages exactly the skill", { skip: hasZip ? false : "zip is not installed" }, async () => {
  const a = await buildInCopy();
  const b = await buildInCopy();
  try {
    assert.equal(a.sha, b.sha, "two builds of the same tree must be byte-identical");

    const list = spawnSync("unzip", ["-Z1", a.zip], { encoding: "utf8" });
    assert.equal(list.status, 0, list.stderr);
    const entries = list.stdout.split("\n").filter(Boolean);
    const files = entries.filter((e) => !e.endsWith("/"));

    const tops = new Set(entries.map((e) => e.split("/")[0]));
    assert.deepEqual([...tops], [a.name], "the zip must hold one top-level folder named after the skill");

    const expected = ["SKILL.md", "DISCLAIMER.md", "LICENSE"];
    const refs = (await readdir(join(root, "references"), { withFileTypes: true }))
      .filter((d) => d.isFile() && !d.name.startsWith(".") && !/\.pdf$/i.test(d.name))
      .map((d) => `references/${d.name}`);
    assert.ok(refs.length > 0, "references/ should not be empty");
    const states = (await readdir(join(root, "states"), { withFileTypes: true }))
      .filter((d) => d.isFile() && !d.name.startsWith(".") && !/\.pdf$/i.test(d.name))
      .map((d) => `states/${d.name}`);
    assert.ok(states.includes("states/missouri.md") && states.includes("states/kansas.md"), "states/ should hold the Missouri and Kansas files");
    const tpls = (await readdir(join(root, "templates"), { withFileTypes: true }))
      .filter((d) => d.isFile() && !d.name.startsWith(".") && !/\.pdf$/i.test(d.name))
      .map((d) => `templates/${d.name}`);
    assert.ok(tpls.includes("templates/README.md"), "templates/README.md should exist");
    assert.ok(tpls.length > 1, "templates/ should hold templates besides the README");
    const aids = (await readdir(join(root, "templates", "job-aids"), { withFileTypes: true }))
      .filter((d) => d.isFile() && !d.name.startsWith(".") && !/\.pdf$/i.test(d.name))
      .map((d) => `templates/job-aids/${d.name}`);
    assert.ok(aids.length > 0, "templates/job-aids/ should hold the printable job aids");
    for (const f of [...expected, ...refs, ...states, ...tpls, ...aids]) {
      assert.ok(files.includes(`${a.name}/${f}`), `${f} is missing from the zip`);
    }

    assert.ok(!files.includes(`${a.name}/references/missouri-specific.md`), "the old Missouri path must not be packaged");
    const dev = entries.filter((e) => /^[^/]+\/(evals|scripts|facts|dist)\//.test(e));
    assert.deepEqual(dev, [], "evals/, scripts/, facts/ and dist/ are development files and must not be packaged");
    const dotted = entries.filter((e) => e.split("/").some((part) => part.startsWith(".")));
    assert.deepEqual(dotted, [], "the zip must not contain dotfiles");
  } finally {
    await rm(a.dir, { recursive: true, force: true });
    await rm(b.dir, { recursive: true, force: true });
  }
});
