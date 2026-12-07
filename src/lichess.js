// Lichess: the official export endpoint returns the PGN instantly (with clock times).
(() => {
  const MARK = "data-chess-analyzer";
  // /{8-char id} or /game/{8-char id}, /{12-char player id}, optionally /white or /black;
  // "analysis" is the free board, not a game.
  const GAME_PATH = /^\/(?:game\/)?([a-zA-Z0-9]{8})(?:[a-zA-Z0-9]{4})?(?:\/(white|black))?\/?$/;

  const gameId = () => {
    const m = location.pathname.match(GAME_PATH);
    return m && m[1] !== "analysis" ? m[1] : null;
  };

  const getGame = async () => {
    const id = gameId();
    if (!id) CA.fail("noGame");
    const res = await fetch(`${location.origin}/game/export/${id}?clocks=true&evals=false&literate=false`);
    if (!res.ok) CA.fail("noGame");
    const pgn = await res.text();
    const flipped =
      document.querySelector(".cg-wrap")?.classList.contains("orientation-black") ??
      location.pathname.endsWith("/black");
    return { pgn, orientation: flipped ? "black" : "white" };
  };

  const onClick = CA.handler(getGame);

  // Same elements and classes Lichess uses in those spots, so the site's theme styles them.
  const makeButton = (className) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = className;
    btn.setAttribute(MARK, "");
    btn.title = CA.TEXT.open;
    btn.append(CA.icon(), CA.TEXT.analyze);
    return btn;
  };
  // Delegated: Lichess clones the side column after load, and clones lose their own listeners.
  document.addEventListener("click", (event) => {
    const btn = event.target.closest?.(`[${MARK}]`);
    if (btn) onClick({ currentTarget: btn });
  });

  const ensure = () => {
    if (!gameId()) {
      document.querySelectorAll(`[${MARK}], .chess-analyzer-side`).forEach((el) => el.remove());
      return;
    }
    // Game just finished (playing view): a row below Rematch / New opponent / Analysis board.
    const followUp = document.querySelector(".rcontrols .follow-up");
    if (followUp && !followUp.querySelector(`[${MARK}]`)) followUp.append(makeButton("fbt"));

    // Finished game / analysis view: full-width button inside the game info box (server-rendered,
    // never re-rendered by Lichess; the side column itself gets swapped out after load).
    // Lichess keeps hidden copies of the side column around: only use one that is on screen.
    const visible = (sel) => [...document.querySelectorAll(sel)].find((el) => el.getClientRects().length > 0);
    const host = visible(".game__meta") ?? visible(".analyse__side");
    if (host && !host.querySelector(`[${MARK}]`)) {
      const wrap = document.createElement("div");
      wrap.className = "chess-analyzer-side";
      wrap.append(makeButton("button button-metal"));
      host.append(wrap);
    }
    if (!followUp && !host && !warned) {
      warned = true;
      console.info("Chess Analyzer: no place for the button found on", location.pathname);
    }
  };
  let warned = false;

  CA.watch(ensure);
})();
