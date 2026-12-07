// Runs in the page's own JS world: only here is the board's game object visible.
// Answers "chess-analyzer:get" with the PGN of the game currently on the board.
// Strings only, so the reply crosses into the extension's isolated world in Chrome and Firefox.
window.addEventListener("chess-analyzer:get", () => {
  let reply;
  try {
    const board = document.querySelector("wc-chess-board");
    const game = board?.game;
    if (!game?.getPGN) throw new Error("no-board");
    reply = {
      pgn: game.getPGN(),
      variant: game.getVariant?.() ?? "chess",
      over: game.isGameOver?.() ?? true,
      flipped: board.classList.contains("flipped"),
    };
  } catch (e) {
    reply = { error: String(e?.message || e) };
  }
  window.dispatchEvent(new CustomEvent("chess-analyzer:pgn", { detail: JSON.stringify(reply) }));
});
