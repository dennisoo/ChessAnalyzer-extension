// Toolbar popup: pick the optional site theme (stored locally; the content scripts apply it live).
const lang = navigator.language?.toLowerCase().startsWith("de") ? "de" : "en";
const T = {
  de: {
    title: "Chess.com-Theme (optional)",
    hint: "Färbt Chess.com im dunklen Modus um. Standard: aus.",
    disclaimer: "Unabhängiges Projekt – nicht mit Chess.com oder Lichess verbunden.",
  },
  en: {
    title: "Chess.com theme (optional)",
    hint: "Recolours Chess.com in dark mode. Default: off.",
    disclaimer: "Independent project – not affiliated with Chess.com or Lichess.",
  },
}[lang];

document.getElementById("theme-title").textContent = T.title;
document.getElementById("theme-hint").textContent = T.hint;
document.getElementById("disclaimer").textContent = T.disclaimer;

chrome.storage.local.get({ siteTheme: "off" }, ({ siteTheme }) => {
  const list = document.getElementById("themes");
  for (const [id, theme] of Object.entries(CA_THEMES)) {
    const label = document.createElement("label");
    const input = Object.assign(document.createElement("input"), { type: "radio", name: "theme", value: id });
    input.checked = id === siteTheme;
    input.addEventListener("change", () => chrome.storage.local.set({ siteTheme: id }));
    const swatch = document.createElement("span");
    swatch.className = "swatch";
    if (theme.page) swatch.style.background = `linear-gradient(135deg, ${theme.box} 0 55%, ${theme.accent} 55%)`;
    else swatch.classList.add("none");
    label.append(input, swatch, theme.name[lang]);
    list.append(label);
  }
});
