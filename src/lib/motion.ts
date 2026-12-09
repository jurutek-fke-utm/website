const GLYPHS = "!<>-_\\/[]{}=+*^?#";

export const reduced = (): boolean => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// How long the page-change pixel wipe covers the screen. Text waits this long before it scrambles in.
export const WIPE_MS = 1700;

// Replaces an element's text with random glyphs, then settles it left to right into `final`.
// Returns a stop function that restores the final text.
export function scrambleText(el: HTMLElement, final: string, frames = 14): () => void {
  let frame = 0;
  const id = window.setInterval(() => {
    frame += 1;
    el.textContent = Array.from(final)
      .map((ch, i) => {
        if (ch === " ") return " ";
        if (frame >= (i / final.length) * (frames * 0.6) + frames * 0.4) return ch;
        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      })
      .join("");
    if (frame >= frames) {
      window.clearInterval(id);
      el.textContent = final;
    }
  }, 28);
  return () => {
    window.clearInterval(id);
    el.textContent = final;
  };
}
