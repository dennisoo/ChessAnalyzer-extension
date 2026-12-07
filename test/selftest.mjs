// Node self-check of the shared logic: node test/selftest.mjs
import { readFileSync } from "node:fs";
import zlib from "node:zlib";
import assert from "node:assert";
import { createHash } from "node:crypto";
let clip = "";
Object.defineProperty(globalThis.navigator, "clipboard", { value: { writeText: async (t) => (clip = t) } });
new Function(readFileSync(new URL("../vendor/chess.js", import.meta.url), "utf8"))();
new Function(readFileSync(new URL("../src/common.js", import.meta.url), "utf8"))();

const decode = (link) => {
  const q = new URL(link).searchParams;
  return q.get("pgnz") ? zlib.inflateRawSync(Buffer.from(q.get("pgnz"), "base64url")).toString() : q.get("pgn");
};
const short = '[Result "1-0"]\n\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0';
assert.equal(decode(await CA.buildLink(short, "white")), short);

// long game with clocks -> compressed
const c = new ChessJs.Chess();
let moves = "";
for (let i = 0; i < 400 && !c.isGameOver(); i++) {
  const m = c.moves()[i % c.moves().length];
  c.move(m);
  moves += `${i % 2 ? "" : `${i / 2 + 1}. `}${m} {[%clk 0:02:${String(59 - (i % 60)).padStart(2, "0")}.${i % 10}]} `;
}
const long = `[Result "1/2-1/2"]\n\n${moves}1/2-1/2`;
// medium game with clocks -> deflated, clocks kept
const medium = long.split(" ").slice(0, 260).join(" ") + " 1/2-1/2";
const mlink = await CA.buildLink(medium, "black");
assert.ok(mlink.includes("pgnz=") && mlink.length <= 2000, `medium link ${mlink.length}`);
assert.equal(decode(mlink), medium);

// very long game -> clipboard + sha256 (the app checks the hash before using the clipboard)
const link = await CA.buildLink(long, "black");
const hash = new URL(link).searchParams.get("clipboard");
assert.equal(clip, long);
assert.equal(hash, createHash("sha256").update(long, "utf8").digest("hex"));
console.log("medium:", medium.length, "->", mlink.length, "| long:", long.length, "-> clipboard link", link.length);

assert.throws(() => CA.checkPgn('[Result "*"]\n\n1. e4 *'), { message: CA.TEXT.ongoing });
assert.throws(() => CA.checkPgn('[Variant "Chess960"]\n[Result "1-0"]\n\n1. e4 1-0'), { message: CA.TEXT.variant });
assert.throws(() => CA.checkPgn('[Result "1-0"]\n\n1. e5 1-0'), { message: CA.TEXT.invalid });
CA.checkPgn(short);
console.log("ok");
