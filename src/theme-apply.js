// Recolours Chess.com with the theme picked in the popup (default: off = nothing injected).
// Works like a user style: overrides the sites' own CSS colour variables, dark mode only,
// so light-mode text never ends up on a dark background.
(() => {
  const ID = "chess-analyzer-theme";

  const CSS = {
    // Same variables the author's Stylus style overrides.
    chesscom: (t) => `
.dark-mode {
  --color-bg-surface: ${t.surface} !important;
  --color-bg-secondary: ${t.box} !important;
  --color-bg-tertiary: ${t.alt} !important;
  --color-bg-quaternary: ${t.hi} !important;
  /* solid boxes: game-over popup, dialogs, menus, toasts */
  --color-bg-opaque: color-mix(in srgb, ${t.box}, black 15%) !important;
  --color-bg-opaque-lighter: ${t.box} !important;
  --color-bg-gradient-modal: linear-gradient(180deg, ${t.box} 0%, color-mix(in srgb, ${t.box}, black 25%) 100%) !important;
  --color-bg-toaster: ${t.box} !important;
  --color-bg-panel: color-mix(in srgb, ${t.box} 75%, transparent) !important;
  --color-bg-overlay-board: color-mix(in srgb, ${t.box} 65%, transparent) !important;
  --color-bg-item-hovered: ${t.hover} !important;
}
.dark-mode .cc-section-shadow,
.dark-mode .cc-section-shadow-hover {
  --linkBoxShadow: 0 .5rem 0 0 ${t.shadow} !important;
  --linkHoverBackground: ${t.hover} !important;
}
.dark-mode .overview-stats-item-component:hover { background-color: ${t.hover} !important; }
.dark-mode .promo-title { color: ${t.accent} !important; }
${
  t.keepImage
    ? ""
    : `html.dark-mode { --theme-background-color: ${t.page} !important; --theme-background-image: none !important; }
html.dark-mode body.theme-background { background-image: none !important; background-color: ${t.page} !important; }`
}`,
  };

  const apply = (id) => {
    const theme = CA_THEMES[id];
    let style = document.getElementById(ID);
    if (!theme?.page) return style?.remove();
    if (!style) {
      style = document.createElement("style");
      style.id = ID;
      (document.head ?? document.documentElement).append(style);
    }
    style.textContent = CSS.chesscom(theme);
  };

  chrome.storage.local.get({ siteTheme: "off" }, ({ siteTheme }) => apply(siteTheme));
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.siteTheme) apply(changes.siteTheme.newValue);
  });
})();
