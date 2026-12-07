// Shared by the Chess.com and Lichess content scripts: validation, hand-off to the app, toast, SPA watching.
globalThis.CA = (() => {
  const SCHEME = "chesskit"; // must match DEEP_LINK_SCHEME in the app's electron/main.cjs
  const DOWNLOAD_URL = "https://github.com/dennisoo/ChessAnalyzer/releases";
  // Chrome on Windows silently drops external-protocol URLs longer than 2048 characters.
  const LINK_LIMIT = 2000;

  const de = navigator.language?.toLowerCase().startsWith("de");
  const TEXT = {
    open: de ? "In Chess Analyzer öffnen" : "Open in Chess Analyzer",
    analyze: de ? "In Chess Analyzer analysieren" : "Analyze in Chess Analyzer",
    opening: de ? "Partie wird in Chess Analyzer geöffnet …" : "Opening the game in Chess Analyzer …",
    notInstalled: de ? "Nichts passiert? App herunterladen" : "Nothing happened? Download the app",
    ongoing: de ? "Die Partie läuft noch – erst nach Spielende analysieren." : "This game is still running – analyse it after it has finished.",
    variant: de ? "Nur Standardschach wird unterstützt (keine Varianten/Chess960)." : "Only standard chess is supported (no variants/Chess960).",
    noGame: de ? "Keine Partie auf dieser Seite gefunden." : "No game found on this page.",
    invalid: de ? "Die Partie konnte nicht gelesen werden." : "Could not read this game.",
    tooLong: de ? "Die Partie ist zu lang für die Übergabe (Zwischenablage nicht verfügbar)." : "This game is too long to hand over (clipboard unavailable).",
  };

  // Own icon: a rising evaluation line. Inherits the site's text colour (light and dark themes).
  const icon = () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("chess-analyzer-icon");
    // No innerHTML: pages enforcing Trusted Types (Chrome) would throw.
    const el = (tag, attrs) => {
      const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
      return node;
    };
    svg.append(
      el("path", { d: "M2.5 19.5l5.5-5 4 3 6.5-9", fill: "none", stroke: "currentColor", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round" }),
      el("circle", { cx: "19.5", cy: "6", r: "2.8", fill: "currentColor" }),
    );
    return svg;
  };

  const fail = (key) => {
    throw new Error(TEXT[key]);
  };

  // Validates with chess.js; throws a user-facing message for anything the app can't analyse.
  const checkPgn = (pgn) => {
    const chess = new ChessJs.Chess();
    try {
      chess.loadPgn(pgn);
    } catch {
      fail("invalid");
    }
    const headers = chess.getHeaders();
    if (headers.Variant && !/^(standard|from position)$/i.test(headers.Variant)) fail("variant");
    if (!headers.Result || headers.Result === "*") fail("ongoing");
    if (!chess.history().length) fail("invalid");
  };

  const base64url = (bytes) => {
    let bin = "";
    for (const b of bytes) bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };

  const deflate = async (text) => {
    const stream = new Blob([text]).stream().pipeThrough(new CompressionStream("deflate-raw"));
    return base64url(new Uint8Array(await new Response(stream).arrayBuffer()));
  };

  const link = (params) => `${SCHEME}://analyze?${new URLSearchParams(params)}`;

  const sha256 = async (text) =>
    [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)))]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

  // Plain ?pgn= when it fits (works with every app version); otherwise deflate (?pgnz=).
  // Very long games (≈130+ plies with clock times) go through the clipboard: the link only
  // carries the PGN's SHA-256, so the app reads the clipboard only when it holds exactly this game.
  const buildLink = async (pgn, orientation) => {
    const plain = link({ pgn, orientation });
    if (plain.length <= LINK_LIMIT) return plain;
    const packed = link({ pgnz: await deflate(pgn), orientation });
    if (packed.length <= LINK_LIMIT) return packed;
    try {
      await navigator.clipboard.writeText(pgn);
    } catch {
      fail("tooLong");
    }
    return link({ clipboard: await sha256(pgn), orientation });
  };

  let toastTimer;
  const toast = (message, { download = false } = {}) => {
    document.getElementById("chess-analyzer-toast")?.remove();
    const box = document.createElement("div");
    box.id = "chess-analyzer-toast";
    box.setAttribute("role", "status");
    box.append(icon(), Object.assign(document.createElement("span"), { textContent: message }));
    if (download) {
      const a = Object.assign(document.createElement("a"), {
        href: DOWNLOAD_URL,
        target: "_blank",
        rel: "noopener noreferrer",
        textContent: TEXT.notInstalled,
      });
      box.append(a);
    }
    const close = Object.assign(document.createElement("button"), { type: "button", textContent: "×" });
    close.setAttribute("aria-label", "Close");
    close.addEventListener("click", () => box.remove());
    box.append(close);
    document.body.append(box);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.remove(), 8000);
  };

  // Click handler factory: getGame() resolves to { pgn, orientation } or throws a user-facing error.
  const handler = (getGame) => async (event) => {
    const button = event.currentTarget;
    if (button.getAttribute("aria-busy") === "true") return;
    button.setAttribute("aria-busy", "true");
    try {
      const { pgn, orientation } = await getGame();
      checkPgn(pgn);
      const href = await buildLink(pgn, orientation);
      const a = Object.assign(document.createElement("a"), { href });
      a.style.display = "none";
      document.body.append(a);
      a.click();
      a.remove();
      toast(TEXT.opening, { download: true });
    } catch (e) {
      console.warn("Chess Analyzer:", e);
      toast(e?.message && Object.values(TEXT).includes(e.message) ? e.message : TEXT.invalid);
    } finally {
      button.removeAttribute("aria-busy");
    }
  };

  // SPA pages rebuild their DOM constantly: re-run ensure() (cheap, idempotent) at most every 300 ms.
  const watch = (ensure) => {
    let queued = false;
    const run = () => {
      queued = false;
      ensure();
    };
    new MutationObserver(() => {
      if (!queued) {
        queued = true;
        setTimeout(run, 300);
      }
    }).observe(document.body, { childList: true, subtree: true });
    ensure();
  };

  return { TEXT, icon, handler, watch, fail, buildLink, checkPgn };
})();
