export type Mode = "dark" | "light";

// Accent presets taken from the JURUTEK logo (black, gold, red) plus the electric blue used on
// the reference site. Each has a version for dark and light mode. Text on the dark hero uses
// `onDark`, a brighter tone that keeps at least 4.5:1 contrast on black.
export const accents = {
  red: { label: "Logo red", dark: "#E5504C", light: "#CE2825", onDark: "#FF6B63" },
  gold: { label: "Logo gold", dark: "#F6A61B", light: "#9A6500", onDark: "#F6A61B" },
  mono: { label: "Black / white", dark: "#F5F5F5", light: "#000000", onDark: "#F5F5F5" },
  blue: { label: "Reference blue", dark: "#7C95FF", light: "#0055FF", onDark: "#8FA6FF" },
} as const;

export type AccentKey = keyof typeof accents;

// "auto" means each page picks its own tone from the palette below. Choosing a named accent
// overrides that and keeps the same colour on every page.
export type AccentChoice = AccentKey | "auto";

export interface Prefs {
  mode: Mode;
  accent: AccentChoice;
}

// The tone each page opens with, so moving through the site feels like a change of scene.
// Unknown routes fall back to red.
export const pageAccents: Record<string, AccentKey> = {
  home: "red",
  about: "gold",
  activities: "blue",
  resources: "red",
  gallery: "gold",
  partners: "blue",
  contact: "red",
  notfound: "mono",
};

export function resolveAccent(prefs: Prefs, page?: string): AccentKey {
  if (prefs.accent !== "auto") return prefs.accent;
  return (page && pageAccents[page]) || "red";
}

const STORAGE_KEY = "jurutek-theme";
const STORE_VERSION = 2;
const defaults: Prefs = { mode: "light", accent: "auto" };

export function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as Partial<Prefs> & { v?: number };
      // Before v2 the accent was always a named colour. Those old saves predate "auto", so the
      // accent falls back to auto while the saved light/dark choice is kept.
      const accent =
        saved.v === STORE_VERSION &&
        (saved.accent === "auto" || (saved.accent && saved.accent in accents))
          ? (saved.accent as AccentChoice)
          : defaults.accent;
      const mode = saved.mode === "dark" || saved.mode === "light" ? saved.mode : defaults.mode;
      return { mode, accent };
    }
  } catch {
    // Storage can be blocked; fall back to defaults.
  }
  return defaults;
}

export function applyPrefs(prefs: Prefs, page?: string): void {
  const root = document.documentElement;
  const key = resolveAccent(prefs, page);
  root.dataset.theme = prefs.mode;
  root.dataset.accent = key;
  root.style.setProperty("--accent", accents[key][prefs.mode]);
  root.style.setProperty("--accent-on-dark", accents[key].onDark);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...prefs, v: STORE_VERSION }));
  } catch {
    // Ignore: the choice still applies for this visit.
  }
}

export function initTheme(): void {
  const page = window.location.hash.replace("#", "") || "home";
  applyPrefs(loadPrefs(), page);
}
