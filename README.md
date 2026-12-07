# Chess Analyzer – browser extension

Adds an **Open in Chess Analyzer** button to finished games on Chess.com and Lichess and opens the game in the
[Chess Analyzer](https://github.com/dennisoo/ChessAnalyzer) desktop app with one click, including clock times.
One Manifest V3 codebase for Chrome (and other Chromium browsers) and Firefox 128+.

## Where the button appears

| Site | Place | Look |
| --- | --- | --- |
| Chess.com game page | icon row under the move list (next to Share / Self Analysis) | the site's own icon-button classes |
| Chess.com game-over popup | under *Game Review* | the site's own secondary button |
| Chess.com analysis / review page | secondary controls (next to *Game Review*) | the site's own icon-button classes |
| Chess.com review sidebar | full-width button under *Game Review* | the site's own secondary button |
| Lichess, game just finished | under *Rematch / New opponent* | Lichess' `fbt` button |
| Lichess analysis view of a game | inside the game info box (left column) | Lichess' `button-metal` button |

The icon is the extension's own (a rising evaluation line) and uses the site's text colour, so it fits light and dark themes.
No site logos are used.

## How it gets the game (no waiting for the public archive)

- **Chess.com:** reads the PGN from the board you are looking at (`src/chesscom-page.js` runs in the page and asks
  the board for its PGN). Works the moment a live or daily game ends; no network request at all.
- **Lichess:** the official export endpoint `https://lichess.org/game/export/{id}`, which is instant.
- The PGN is checked with [chess.js](https://github.com/jhlywa/chess.js) first. Ongoing games and variants
  (Chess960, Crazyhouse, …) are rejected with a short message. The board orientation you see is passed on.

## Hand-off to the app

The extension opens a `chesskit://analyze?…` link, which the installed app registers.

- short games: `?pgn=<PGN>` (understood by every app version)
- longer games: `?pgnz=<deflate-raw, base64url>` – Chrome on Windows ignores external links over 2048 characters
- very long games (≈130+ moves with clocks): the PGN is copied to the clipboard and the link carries only its
  SHA-256; the app reads the clipboard only if the hash matches

`pgnz` and the clipboard hand-off need Chess Analyzer **1.0.3 or newer**. If nothing happens after the click,
the toast links to the [download page](https://github.com/dennisoo/ChessAnalyzer/releases).

## Install (unpacked)

```
node scripts/build.mjs
```

builds `dist/chrome`, `dist/firefox` and a store-ready zip of each.

- **Chrome / Edge / Brave:** `chrome://extensions` → enable *Developer mode* → *Load unpacked* → pick `dist/chrome`
  (the repo root works too; Chrome then only warns about the Firefox-only manifest key).
- **Firefox:** `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on…* → pick `manifest.json`
  (repo root or `dist/firefox`). Temporary add-ons are removed when Firefox closes.

The first click asks once whether the site may open Chess Analyzer; tick *Always allow*.

## Optional site theme (off by default)

Click the extension icon in the toolbar to recolour Chess.com with one of the Chess Analyzer app's
themes: *Forest*, *Dark*, *Anime (Purple)*, *Midnight* or *Wood*. It only swaps Chess.com's own colour variables,
and only in its dark mode. The default is *Off*, which injects nothing. The choice is stored locally
(`storage` permission).

## Privacy

Full policy: [PRIVACY.md](PRIVACY.md).

The extension collects nothing and has no server. It only runs on `www.chess.com` and `lichess.org`; the only
request it makes is the Lichess export of the game you clicked. The game leaves the browser only towards the
Chess Analyzer app on your own computer (via the link above, or your clipboard for very long games).

## Development

- `node test/selftest.mjs` – checks validation and all three hand-off encodings (no dependencies)
- `vendor/chess.js` – chess.js 1.2.0 (BSD-2-Clause, `vendor/chess.js.LICENSE`) wrapped as a classic script

## Disclaimer

Chess Analyzer is an independent hobby project. It is **not affiliated with, endorsed by, or sponsored by**
Chess.com, Lichess.org or any other chess site or company. "Chess.com" and "Lichess" are named only to say which
sites the extension works on; all trademarks belong to their respective owners. The extension uses no logos or
assets of those sites; its buttons only reuse the sites' own styling classes so they fit in visually.

The extension depends on the current layout of those websites and may stop working when they change it.
It is provided as is, without warranty (see `LICENSE`).

## License

AGPL-3.0, like the app. See `LICENSE`.
