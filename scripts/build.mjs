// Builds dist/chrome and dist/firefox (unpacked) plus a .zip of each for the stores.
// The only difference: Chrome's copy drops the Firefox-only "browser_specific_settings" key.
// Usage: node scripts/build.mjs
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const FILES = ["manifest.json", "src", "popup", "vendor", "icons", "LICENSE"];
const manifest = JSON.parse(readFileSync("manifest.json", "utf8"));

rmSync("dist", { recursive: true, force: true });
for (const browser of ["chrome", "firefox"]) {
  const out = `dist/${browser}`;
  mkdirSync(out, { recursive: true });
  for (const f of FILES) cpSync(f, `${out}/${f}`, { recursive: true });
  const m = structuredClone(manifest);
  if (browser === "chrome") delete m.browser_specific_settings;
  writeFileSync(`${out}/manifest.json`, `${JSON.stringify(m, null, 2)}\n`);
  // shortcut: relies on bsdtar (built into Windows 10+ and macOS); on Linux use `zip -r` instead.
  execFileSync("tar", ["-a", "-cf", `../chess-analyzer-${browser}-${m.version}.zip`, ...FILES], { cwd: out });
  console.log(`dist/chess-analyzer-${browser}-${m.version}.zip`);
}
