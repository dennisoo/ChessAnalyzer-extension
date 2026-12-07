# Privacy policy – Chess Analyzer browser extension

*Last updated: 7 December 2026*

**Short version: the extension collects no data, has no server and sends nothing to the developer or anyone else.**

## What the extension does

It adds an "Analyze in Chess Analyzer" button to finished games on www.chess.com and lichess.org. When you click
it, the game (PGN: moves, player names, ratings, clock times as shown on the page) is handed to the Chess Analyzer
desktop app on your own computer through a `chesskit://` link.

## Data it touches

| Data | When | Where it goes |
| --- | --- | --- |
| The game you clicked (PGN) | only when you click the button | to the Chess Analyzer app on your computer, via the `chesskit://` link; for very long games via your clipboard |
| Lichess game export | only when you click the button on Lichess | requested from `lichess.org/game/export/{id}` (Lichess' official export); the request goes straight from your browser to Lichess |
| Your theme choice (e.g. "Off" or "Anime") | when you pick a theme in the popup | stored locally in your browser (`storage` permission); never sent anywhere |

Nothing else is read, stored or transmitted. There are no analytics, no tracking, no cookies, no ads, no
remote code and no accounts. The extension makes no request to any server of its own; it has none.

## Permissions

- **Access to www.chess.com and lichess.org:** to show the button on game pages and read the game you are viewing.
  The extension runs on no other site.
- **storage:** to remember the optional Chess.com colour theme you picked (default: off).

## Clipboard

Only for very long games (about 130+ moves with clock times), which do not fit into a link, the PGN is copied to
your clipboard. The app reads it only if its fingerprint (SHA-256) matches the link, i.e. only that exact game.

## Third parties

Chess.com and Lichess are independent sites with their own privacy policies; the extension is not affiliated
with either. The Lichess export request is subject to Lichess' privacy policy.

## Changes and contact

Changes to this policy are made in this file; its history is public in this repository.
Questions: open an issue at <https://github.com/dennisoo/ChessAnalyzer-extension/issues>.
