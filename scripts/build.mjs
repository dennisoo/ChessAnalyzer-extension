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
  // On Windows call System32\tar.exe explicitly: Git Bash's GNU tar would silently write a tar, not a zip.
  const tar = process.platform === "win32" ? `${process.env.SystemRoot}/System32/tar.exe` : "tar";
  execFileSync(tar, ["-a", "-cf", `../chess-analyzer-${browser}-${m.version}.zip`, ...FILES], { cwd: out });
  const zip = `dist/chess-analyzer-${browser}-${m.version}.zip`;
  if (readFileSync(zip).subarray(0, 2).toString() !== "PK") throw new Error(`${zip} is not a zip file`);
  console.log(zip);
}
