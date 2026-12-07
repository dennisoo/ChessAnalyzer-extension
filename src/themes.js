// Optional site colour themes, OFF by default. Shared by the popup and src/theme-apply.js.
// Colours are the Chess Analyzer app's own dark themes (chess_analyzer/src/sections/layout/themes.ts);
// "anime" on Chess.com matches the author's Stylus purple style.
// page = page background, surface = big surfaces, box = panels/cards, alt/hi = nested or raised areas,
// hover = hover background, shadow = shadow under boxes/buttons, accent = highlight text.
// keepImage: keep the site's own background image (Chess.com themes) instead of a flat colour.
globalThis.CA_THEMES = {
  off: { name: { de: "Aus (Original der Seite)", en: "Off (site default)" } },
  forest: {
    name: { de: "Forest (App-Standard)", en: "Forest (app default)" },
    page: "#0a120e", surface: "#0a120e", box: "#16241c", alt: "#223a2d", hi: "#305340",
    hover: "rgba(150,255,190,0.10)", shadow: "#08100c", accent: "#5fd68a",
  },
  classic: {
    name: { de: "Dark", en: "Dark" },
    page: "#1c1b19", surface: "#1c1b19", box: "#2b2a27", alt: "#403e3a", hi: "#524f4b",
    hover: "rgba(255,255,255,0.08)", shadow: "#1f1e1c", accent: "#81b64c",
  },
  anime: {
    name: { de: "Anime (Lila)", en: "Anime (Purple)" },
    page: "rgb(0, 0, 0)", surface: "rgb(0, 0, 0)", box: "rgba(50, 5, 55, .98)",
    alt: "rgba(58, 7, 72, .56)", hi: "rgba(35, 0, 64, .77)",
    hover: "rgba(149, 0, 255, .7)", shadow: "rgba(63, 0, 123, .85)", accent: "rgb(255, 0, 206)",
    keepImage: true,
  },
  midnight: {
    name: { de: "Midnight", en: "Midnight" },
    page: "#080d1b", surface: "#080d1b", box: "#121c35", alt: "#1f2f55", hi: "#2e4478",
    hover: "rgba(140,170,255,0.12)", shadow: "#070d1c", accent: "#7aa2ff",
  },
  wood: {
    name: { de: "Wood", en: "Wood" },
    page: "#1a120b", surface: "#1a120b", box: "#2b1f16", alt: "#43301f", hi: "#5a4230",
    hover: "rgba(255,215,160,0.10)", shadow: "#150e08", accent: "#e0a458",
  },
};
