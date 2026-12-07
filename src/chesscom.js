// Chess.com: reads the PGN from the board the user is looking at (via src/chesscom-page.js),
// so finished games open instantly instead of waiting for the public archive API.
(() => {
  const MARK = "data-chess-analyzer";

  const askPage = () =>
    new Promise((resolve, reject) => {
      const onReply = (e) => {
        clearTimeout(timer);
        resolve(JSON.parse(e.detail));
      };
      const timer = setTimeout(() => {
        window.removeEventListener("chess-analyzer:pgn", onReply);
        reject(new Error(CA.TEXT.noGame));
      }, 1500);
      window.addEventListener("chess-analyzer:pgn", onReply, { once: true });
      window.dispatchEvent(new Event("chess-analyzer:get"));
    });

  const getGame = async () => {
    const game = await askPage();
    if (game.error || !game.pgn) CA.fail("noGame");
    if (game.variant !== "chess") CA.fail("variant");
    if (!game.over) CA.fail("ongoing");
    // [%timestamp] is per-move think time noise the app doesn't use; keeps the link short.
    let pgn = game.pgn.replace(/\[%timestamp [^\]]*\]/g, "").replace(/\{\s*\}/g, "");
    if (!/^\[Link /m.test(pgn)) pgn = `[Link "${location.origin}${location.pathname}"]\n${pgn}`;
    return { pgn, orientation: game.flipped ? "black" : "white" };
  };

  const onClick = CA.handler(getGame);

  // Builds a <button> that copies the look (classes, data-*, icon wrapper) of one of the site's own buttons.
  const nativeButton = (template, { text, secondary = false } = {}) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = template.className;
    for (const { name, value } of template.attributes) if (name.startsWith("data-")) btn.setAttribute(name, value);
    if (secondary) {
      btn.className = btn.className.replace(/cc-button-primary(?=_|\b)/g, "cc-button-secondary");
      btn.dataset.variant = "secondary";
    }
    btn.setAttribute(MARK, "");
    btn.setAttribute("aria-label", CA.TEXT.open);
    btn.title = CA.TEXT.open;
    const glyph = template.querySelector(".cc-icon-glyph, [class*='cc-icon-glyph']");
    const wrap = glyph ? glyph.cloneNode(false) : document.createElement("span");
    wrap.append(CA.icon());
    btn.append(wrap);
    if (text) {
      const line = template.querySelector("[class*='cc-button-one-line']");
      const label = line ? line.cloneNode(false) : document.createElement("span");
      label.textContent = text;
      btn.append(label);
    }
    btn.addEventListener("click", onClick);
    return btn;
  };

  const isGamePage = () => /\/game\//.test(location.pathname);

  const ensure = () => {
    if (!isGamePage()) {
      document.querySelectorAll(`[${MARK}]`).forEach((el) => el.remove());
      return;
    }

    // Game page: icon row under the move list (Share, Add to Collection, Self Analysis …)
    const icons = document.querySelector(".game-icons-container-component");
    if (icons && !icons.querySelector(`[${MARK}]`)) {
      const template = icons.querySelector("button.cc-icon-button-component");
      if (template) {
        const after = icons.querySelector('[aria-label="Self Analysis"]') ?? icons.lastElementChild;
        after.after(nativeButton(template));
      }
    }

    // Analysis / Game Review page: secondary controls (New Analysis, Save Game, Game Review …)
    const controls = document.querySelector(".game-controls-secondary-component");
    if (controls && !controls.querySelector(`[${MARK}]`)) {
      const template = controls.querySelector("button.cc-icon-button-component");
      if (template) {
        const after = controls.querySelector('[aria-label="Game Review"]') ?? template;
        after.after(nativeButton(template));
      }
    }

    // Sidebar: a full-size button right under the big "Game Review" button, in the secondary style.
    const review = document.querySelector(".game-review-buttons-component");
    if (review && !review.querySelector(`[${MARK}]`)) {
      const template = review.querySelector("a[class*='cc-button-component'], button[class*='cc-button-component']");
      if (template) review.append(nativeButton(template, { text: CA.TEXT.analyze, secondary: true }));
    }

    // Game-over modal: next to "Game Review", in the site's secondary button style.
    const modal = document.querySelector(".game-over-modal-shell-buttons");
    if (modal && !modal.querySelector(`[${MARK}]`)) {
      const template = modal.querySelector("a[class*='cc-button-component'], button[class*='cc-button-component']");
      if (template) modal.append(nativeButton(template, { text: CA.TEXT.analyze, secondary: true }));
    }
  };

  CA.watch(ensure);
})();
