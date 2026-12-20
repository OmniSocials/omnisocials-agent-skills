// Exercise a real project-local install. Pass a local skills/bin/cli.mjs
// as the first argument for offline verification.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const workflows = readdirSync(join(root, "skills")).filter(name => name.startsWith("omnisocials-"));
const cli = process.argv[2] ? resolve(process.argv[2]) : null;
const command = cli ? process.execPath : "npx";
const args = cli ? [cli] : ["--yes", "skills@1.10.1"];

function install(names) {
  const dir = mkdtempSync(join(tmpdir(), "omnisocials-install-"));
  try {
    execFileSync(command, [...args, "add", root, "--skill", ...names, "-a", "codex", "--copy", "-y"], {
      cwd: dir,
      env: { ...process.env, HOME: dir, USERPROFILE: dir, CODEX_HOME: join(dir, ".codex"), DISABLE_TELEMETRY: "1" },
      timeout: 60000,
    });
    const target = join(dir, ".agents/skills");
    assert.deepEqual(readdirSync(target).sort(), [...names].sort());
    for (const name of names) {
      const files = name === "omnisocials" ? ["SKILL.md", "scripts/omnisocials.js"] : ["SKILL.md", "agents/openai.yaml"];
      for (const file of files) {
        assert.deepEqual(readFileSync(join(target, name, file)), readFileSync(join(root, "skills", name, file)));
      }
    }
    console.log("Installed and verified", names.join(", "));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

assert.ok(workflows.length > 0);
for (const name of ["omnisocials", ...workflows]) install([name]);
install(workflows);
