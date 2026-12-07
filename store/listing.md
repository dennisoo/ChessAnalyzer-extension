# Store listing texts (Chrome Web Store + addons.mozilla.org)

Upload: `node scripts/build.mjs` → `dist/chess-analyzer-chrome-<v>.zip` / `dist/chess-analyzer-firefox-<v>.zip`.
Privacy policy URL: https://github.com/dennisoo/ChessAnalyzer-extension/blob/main/PRIVACY.md
Homepage / support: https://github.com/dennisoo/ChessAnalyzer-extension
Category: Chrome **Tools**, Firefox **Games & Entertainment**.

## Name

Chess Analyzer

## Short description (Chrome summary ≤ 132 chars; same as manifest)

Opens finished Chess.com and Lichess games in the Chess Analyzer desktop app. Independent project, not affiliated with either site.

DE: Öffnet beendete Chess.com- und Lichess-Partien in der Chess-Analyzer-Desktop-App. Unabhängiges Projekt, mit keiner der Seiten verbunden.

## Detailed description – English

Analyze your Chess.com and Lichess games in the free Chess Analyzer desktop app with one click.

After a game, the extension adds an "Analyze in Chess Analyzer" button next to the site's own buttons. One click
opens the game in the app, including clock times, so you can see your time usage per move.

• Works on finished games on Chess.com (game page, game-over popup, review) and Lichess
• The game arrives instantly – no waiting for the public game archive
• Keeps the board orientation and clock times
• Optional Chess.com colour themes from the app (Forest, Dark, Anime, Midnight, Wood) – off by default
• No account, no tracking, no data collection, open source (AGPL-3.0)

Requires the Chess Analyzer desktop app for Windows (free): https://github.com/dennisoo/ChessAnalyzer/releases

Chess Analyzer is an independent project and is not affiliated with, endorsed by or sponsored by Chess.com or
Lichess.org. Their names are used only to describe which sites the extension works on.

## Detailed description – Deutsch

Analysiere deine Chess.com- und Lichess-Partien mit einem Klick in der kostenlosen Chess-Analyzer-Desktop-App.

Nach einer Partie fügt die Extension neben den Buttons der Seite einen Button „In Chess Analyzer analysieren" ein.
Ein Klick öffnet die Partie in der App – mit Bedenkzeiten, damit du deinen Zeitverbrauch pro Zug siehst.

• Für beendete Partien auf Chess.com (Partieseite, Spielende-Fenster, Review) und Lichess
• Die Partie kommt sofort an – kein Warten auf das öffentliche Partiearchiv
• Brettausrichtung und Bedenkzeiten bleiben erhalten
• Optionale Chess.com-Farbthemes aus der App (Forest, Dark, Anime, Midnight, Wood) – standardmäßig aus
• Kein Konto, kein Tracking, keine Datenerhebung, Open Source (AGPL-3.0)

Benötigt die Chess-Analyzer-Desktop-App für Windows (kostenlos): https://github.com/dennisoo/ChessAnalyzer/releases

Chess Analyzer ist ein unabhängiges Projekt und steht in keiner Verbindung zu Chess.com oder Lichess.org und wird
von ihnen weder unterstützt noch gesponsert. Die Namen werden nur genannt, um zu beschreiben, wo die Extension
funktioniert.

## Chrome "Privacy practices" tab

**Single purpose:** Adds a button to finished games on Chess.com and Lichess that opens the game in the Chess
Analyzer desktop app on the user's computer.

**Permission justifications**
- Host permission `https://www.chess.com/*`: shows the button on Chess.com game pages and reads the PGN of the game
  the user is viewing (from the page) when the user clicks it; applies the optional colour theme.
- Host permission `https://lichess.org/*`: shows the button on Lichess game pages and fetches the clicked game from
  Lichess' official export endpoint (`/game/export/{id}`).
- `storage`: remembers the optional colour theme the user picked in the popup (default: off).

**Remote code:** No, I am not using remote code.

**Data usage:** tick nothing (the extension collects no user data). Certify all three statements
(not sold, not used for unrelated purposes, not used for creditworthiness).

## Firefox (AMO) notes

- Data collection: manifest declares `data_collection_permissions: { required: ["none"] }`.
- Source code submission: not needed – nothing is minified or bundled; `vendor/chess.js` is the unmodified
  chess.js 1.2.0 build (BSD-2-Clause, license file next to it).
- Reviewer note: "The button hands the game to a locally installed desktop app via a custom protocol link
  (chesskit://). The app is open source: https://github.com/dennisoo/ChessAnalyzer."

## Images needed

- Icon 128×128: `icons/icon-128.png`
- Chrome: 1–5 screenshots 1280×800 (or 640×400), small promo tile 440×280
- Firefox: screenshots (any size, 1280×800 recommended)

Suggested screenshots: Chess.com game-over popup with the button · Chess.com review sidebar with the button ·
Lichess game with the button · the game opened in the app (clock chart) · popup with theme choice.
