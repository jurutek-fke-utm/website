import { useEffect, useRef, useState } from "react";
import {
  accents,
  applyPrefs,
  loadPrefs,
  resolveAccent,
  type AccentChoice,
  type AccentKey,
  type Mode,
  type Prefs,
} from "../theme";

// Floating appearance control. It sits in the bottom-right corner on every page, so the accent and
// light/dark choice is always one click away without scrolling to the footer.
export function ThemeButton({ page }: { page?: string }) {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(loadPrefs);
  const wrap = useRef<HTMLDivElement>(null);

  // A page change closes the menu, the same way the mobile menu behaves.
  useEffect(() => setOpen(false), [page]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        wrap.current?.querySelector<HTMLElement>(".theme-fab")?.focus();
      }
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    wrap.current?.querySelector<HTMLElement>(".theme-menu button")?.focus();
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const update = (next: Prefs) => {
    setPrefs(next);
    applyPrefs(next, page);
    // One pick is enough: close the menu and put focus back on the button.
    setOpen(false);
    wrap.current?.querySelector<HTMLElement>(".theme-fab")?.focus();
  };

  const auto = resolveAccent(prefs, page);
  const accentKeys = Object.keys(accents) as AccentKey[];
  const modes: Mode[] = ["light", "dark"];

  return (
    <div className="theme" ref={wrap}>
      {open && (
        <div className="theme-menu" role="menu" aria-label="Colour and display options">
          <p className="mono-label">Accent</p>
          <button
            type="button"
            role="menuitemradio"
            aria-checked={prefs.accent === "auto"}
            className="swatch-row"
            onClick={() => update({ ...prefs, accent: "auto" })}
          >
            <span className="swatch swatch-auto" aria-hidden="true" />
            Auto (per page)
            {prefs.accent === "auto" && <span className="swatch-check" aria-hidden="true">✓</span>}
          </button>
          {accentKeys.map((key) => (
            <button
              key={key}
              type="button"
              role="menuitemradio"
              aria-checked={prefs.accent === key}
              className="swatch-row"
              onClick={() => update({ ...prefs, accent: key as AccentChoice })}
            >
              <span className="swatch" style={{ background: accents[key][prefs.mode] }} aria-hidden="true" />
              {accents[key].label}
              {prefs.accent === key && <span className="swatch-check" aria-hidden="true">✓</span>}
            </button>
          ))}
          <p className="mono-label">Mode</p>
          {modes.map((m) => (
            <button
              key={m}
              type="button"
              role="menuitemradio"
              aria-checked={prefs.mode === m}
              className="swatch-row"
              onClick={() => update({ ...prefs, mode: m })}
            >
              <span className={`mode-dot ${m}`} aria-hidden="true" />
              {m === "dark" ? "Dark" : "Light"}
              {prefs.mode === m && <span className="swatch-check" aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        className="theme-fab"
        aria-label="Change accent colour and display mode"
        aria-haspopup="menu"
        aria-expanded={open}
        title="Accent colour and display mode"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="dot" aria-hidden="true" style={{ background: accents[auto][prefs.mode] }} />
      </button>
    </div>
  );
}
