// Builds themes/*.json from VS Code's own Dark Modern / Light Modern themes
// (in build/upstream, MIT licensed by Microsoft) plus the SlashStar accents below.
// Syntax colours are left exactly as VS Code ships them.
//
//   npm run build
//
// To pick up a newer VS Code, refresh build/upstream with `npm run fetch-upstream`.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const upstream = join(here, "upstream");
const out = join(here, "..", "themes");

// Brand palette (same tokens as the store's global.css).
const ink = "#0F1013";        // brand near-black, text on green
const green = "#6B9B59";      // brand green fill
const greenHover = "#7DAD6B";
const greenTextDark = "#8DBF7A"; // green as text on dark backgrounds
const greenTextLight = "#3F6E30"; // green as text on light backgrounds

// ---- JSONC loader (the upstream files have comments and trailing commas) ----
function parseJsonc(text) {
  let s = "", i = 0, inStr = false;
  while (i < text.length) {
    const c = text[i], n = text[i + 1];
    if (inStr) {
      s += c;
      if (c === "\\") { s += n; i += 2; continue; }
      if (c === '"') inStr = false;
      i++;
    } else if (c === '"') { inStr = true; s += c; i++; }
    else if (c === "/" && n === "/") { while (i < text.length && text[i] !== "\n") i++; }
    else if (c === "/" && n === "*") { i = text.indexOf("*/", i + 2) + 2; }
    else { s += c; i++; }
  }
  return JSON.parse(s.replace(/,(\s*[}\]])/g, "$1"));
}

// Resolve "include" chains the same way VS Code does: parent first, child wins.
function load(name) {
  const t = parseJsonc(readFileSync(join(upstream, name), "utf8"));
  let base = { colors: {}, tokenColors: [], semanticTokenColors: {}, semanticHighlighting: false };
  if (t.include) base = load(t.include.replace("./", ""));
  return {
    colors: { ...base.colors, ...(t.colors || {}) },
    tokenColors: [...base.tokenColors, ...(t.tokenColors || [])],
    semanticTokenColors: { ...base.semanticTokenColors, ...(t.semanticTokenColors || {}) },
    semanticHighlighting: t.semanticHighlighting ?? base.semanticHighlighting,
  };
}

// Swap neutral greys for the brand's greys, by value.
function remap(colors, map) {
  const res = {};
  for (const [k, v] of Object.entries(colors)) {
    const hex = v.slice(0, 7).toUpperCase(), alpha = v.slice(7);
    res[k] = map[hex] ? map[hex] + alpha : v;
  }
  return res;
}

const shared = (textGreen) => ({
  // Focus and selection accents
  focusBorder: green,
  "activityBar.activeBorder": green,
  "activityBarBadge.background": green,
  "activityBarBadge.foreground": ink,
  "badge.background": green,
  "badge.foreground": ink,
  "button.background": green,
  "button.foreground": ink,
  "button.hoverBackground": greenHover,
  "progressBar.background": green,
  "panelTitle.activeBorder": green,
  "terminal.tab.activeBorder": green,
  "tab.activeBorderTop": green,
  "tab.selectedBorderTop": greenTextDark,
  "inputOption.activeBorder": green,
  "list.focusAndSelectionOutline": green,
  "welcomePage.progress.foreground": green,
  "textLink.foreground": textGreen,
  "textLink.activeForeground": textGreen,
  "editorCursor.foreground": textGreen,
  "terminalCursor.foreground": textGreen,
  "editorLineNumber.activeForeground": textGreen,
  "chat.slashCommandForeground": textGreen,
  "chat.slashCommandBackground": green + "33",
  "pickerGroup.foreground": textGreen,
  "settings.headerForeground": textGreen,
  "notificationLink.foreground": textGreen,
  "extensionButton.prominentBackground": green,
  "extensionButton.prominentForeground": ink,
  "extensionButton.prominentHoverBackground": greenHover,
  "checkbox.selectBackground": green,

  // The green status bar
  "statusBar.background": green,
  "statusBar.foreground": ink,
  "statusBar.border": green,
  "statusBar.noFolderBackground": green,
  "statusBar.noFolderForeground": ink,
  "statusBar.inactiveBackground": green,
  "statusBar.inactiveForeground": ink,
  "statusBar.focusBorder": ink,
  "statusBarItem.focusBorder": ink,
  "statusBarItem.hoverBackground": ink + "26",
  "statusBarItem.hoverForeground": ink,
  "statusBarItem.activeBackground": ink + "40",
  "statusBarItem.prominentBackground": ink + "33",
  "statusBarItem.prominentForeground": ink,
  "statusBarItem.remoteBackground": ink,
  "statusBarItem.remoteForeground": greenTextDark,
  "statusBarItem.remoteHoverBackground": "#23262C",
  "statusBarItem.remoteHoverForeground": greenTextDark,
  "statusBar.debuggingBackground": "#E0A458",
  "statusBar.debuggingForeground": ink,
  "statusBar.debuggingBorder": "#E0A458",
});

const dark = load("dark_modern.json");
dark.colors = {
  ...remap(dark.colors, {
    "#1F1F1F": "#15161A", // editor
    "#1E1E1E": "#15161A",
    "#181818": "#0F1013", // title bar, side bar, panels
    "#202020": "#1A1B20", // widgets
    "#222222": "#1A1B20",
    "#252526": "#1A1B20",
    "#2B2B2B": "#2A2C32", // hairlines
    "#313131": "#1D1F24", // inputs
    "#3C3C3C": "#33363D",
  }),
  ...shared(greenTextDark),
  "sideBar.background": "#111215",
  "sideBarSectionHeader.background": "#111215",
  "list.activeSelectionBackground": "#23262C",
  "list.inactiveSelectionBackground": "#1D1F24",
  "list.hoverBackground": "#1A1B20",
  "inputOption.activeBackground": green + "40",
  "editorGutter.modifiedBackground": "#0078D4", // keep blue so it differs from "added" green
};

const light = load("light_modern.json");
light.colors = {
  ...remap(light.colors, {
    "#F8F8F8": "#F8F8F6", // side bar, panels
    "#F3F3F3": "#F2F2EF",
    "#F2F2F2": "#F2F2EF",
    "#E5E5E5": "#E1E2E5", // hairlines
    "#E8E8E8": "#E8EBE4", // selected row
    "#CECECE": "#C9CACE",
  }),
  ...shared(greenTextLight),
  "tab.selectedBorderTop": green,
  "titleBar.activeBackground": "#F4F4F1",
  "titleBar.inactiveBackground": "#F4F4F1",
  "activityBar.background": "#F4F4F1",
  "inputOption.activeBackground": "#D5E5CE",
  "inputOption.activeForeground": ink,
  "quickInputList.focusBackground": "#E8EBE4",
  "quickInputList.focusForeground": "#121317",
  "quickInputList.focusIconForeground": "#121317",
  "quickInputList.focusHighlightForeground": greenTextLight,
  "modernActivityBarItem.activeBackground": "#E8EBE4",
  "editorGutter.modifiedBackground": "#005FB8",
  "statusBar.debuggingBackground": "#FD716C",
  "statusBar.debuggingBorder": "#FD716C",
};

function write(file, name, type, t) {
  const theme = {
    $schema: "vscode://schemas/color-theme",
    name,
    type,
    semanticHighlighting: true,
    colors: Object.fromEntries(Object.entries(t.colors).sort(([a], [b]) => a.localeCompare(b))),
    tokenColors: t.tokenColors,
    semanticTokenColors: t.semanticTokenColors,
  };
  writeFileSync(join(out, file), JSON.stringify(theme, null, "\t") + "\n");
  console.log(`${file}: ${Object.keys(theme.colors).length} UI colours, ${theme.tokenColors.length} syntax rules`);
}

write("slashstar-dark-color-theme.json", "SlashStar Dark", "dark", dark);
write("slashstar-light-color-theme.json", "SlashStar Light", "light", light);
