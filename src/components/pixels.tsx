import { useEffect, useRef } from "react";
import { reduced } from "../lib/motion";

type IconKind = "chip" | "network" | "industry" | "book" | "career" | "bolt";

// Hand-drawn 12 x 12 bitmaps. "#" is a solid cell, "." is empty. They are drawn as SVG
// rectangles with crisp edges so they stay sharp at every size, like the pixel art on the
// reference site.
const PATTERNS: Record<IconKind, string[]> = {
  chip: [
    "............",
    "...######...",
    "...#....#...",
    ".#.#.##.#.#.",
    ".#.#.##.#.#.",
    ".#.######.#.",
    ".#.#.##.#.#.",
    ".#.#.##.#.#.",
    "...#....#...",
    "...######...",
    "............",
    "............",
  ],
  network: [
    "............",
    "...#....#...",
    "..###..###..",
    "...#....#...",
    "....#..#....",
    "...##..##...",
    "..#..##..#..",
    ".#..####..#.",
    "#..........#",
    "............",
    "............",
    "............",
  ],
  industry: [
    "............",
    ".....##.....",
    ".....##.....",
    "...####.....",
    "...#..#.....",
    ".##########.",
    ".#..#..#..#.",
    ".#..#..#..#.",
    ".#..#..#..#.",
    ".##########.",
    "............",
    "............",
  ],
  book: [
    "............",
    "..#########.",
    ".#........#.",
    "#.##.##.##.#",
    "#.##.##.##.#",
    "#..........#",
    "#.##.##.##.#",
    ".#........#.",
    "..#########.",
    "............",
    "............",
    "............",
  ],
  career: [
    "............",
    ".......#####",
    ".........###",
    "........#..#",
    ".......#...#",
    "......#....#",
    ".....#.....#",
    "....#......#",
    "...#########",
    "............",
    "............",
    "............",
  ],
  bolt: [
    "............",
    "......##....",
    ".....##.....",
    "....##......",
    "...#####....",
    "......##....",
    ".....##.....",
    "....##......",
    "...##.......",
    "............",
    "............",
    "............",
  ],
};

export function PixelArt({ kind, className = "" }: { kind: IconKind; className?: string }) {
  const rows = PATTERNS[kind];
  const solid: JSX.Element[] = [];
  const ghosts: JSX.Element[] = [];

  rows.forEach((row, y) => {
    Array.from(row).forEach((cell, x) => {
      if (cell !== "#") return;
      solid.push(<rect key={`s${x}-${y}`} x={x} y={y} width={1} height={1} className="solid" />);
      ghosts.push(<rect key={`g${x}-${y}`} x={x} y={y} width={1} height={1} className="ghost" />);
    });
  });

  return (
    <svg
      className={`pixel-art ${className}`.trim()}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(0.7 0.7)">{ghosts}</g>
      {solid}
    </svg>
  );
}

// A pixel field used behind the hero and every page header. A slow diagonal wave rolls through
// it; cells under the pointer light up in the accent colour and fade out again. Drawn on a canvas
// so it stays cheap even on a full-height hero. `dark` flips the resting cell colour so it reads on
// the black hero as well as on a white inner page.
export function PixelWave({ dark = true }: { dark?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const CELL = 28;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let frame = 0;
    let raf = 0;
    let accent = "#ff5a54";
    let cell = "#ffffff";
    const pointer = { x: -9999, y: -9999, active: false };

    // 4 x 4 ordered dither matrix, so lit cells form a soft halftone edge.
    const BAYER = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5],
    ];

    const readAccent = () => {
      const root = getComputedStyle(document.documentElement);
      accent = root.getPropertyValue("--accent-on-dark").trim() || "#ff5a54";
      cell = dark ? "#ffffff" : root.getPropertyValue("--fg").trim() || "#000000";
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      readAccent();
      draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const wave =
            Math.sin(x * 0.52 + y * 0.78 - t * 0.9) * 0.5 +
            Math.sin(x * 0.17 - y * 0.31 + t * 1.25) * 0.28;
          const dx = (x + 0.5) * CELL - pointer.x;
          const dy = (y + 0.5) * CELL - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const glow = pointer.active ? Math.max(0, 1 - distance / 180) : 0;
          const value = 0.5 + wave * 0.5 + glow * 0.8;
          const edge = BAYER[y % 4][x % 4] / 16 - 0.5;
          if (value + edge > 0.72) {
            // Bright cells stay dim so the hero text keeps its contrast; the pointer glow is the
            // only place the accent colour appears.
            ctx.globalAlpha = Math.min(0.34, 0.05 + (value - 0.72) * 0.9 + glow * 0.5);
            ctx.fillStyle = glow > 0.2 ? accent : cell;
            ctx.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
          } else if (value + edge > 0.5) {
            ctx.globalAlpha = 0.02 + (value - 0.5) * 0.16;
            ctx.fillStyle = cell;
            ctx.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      frame += 1;
      draw(frame * 0.018);
      raf = window.requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    resize();
    if (!reduced()) raf = window.requestAnimationFrame(loop);

    // Repaint once when the theme (and therefore the accent colour) changes.
    const themeObserver = new MutationObserver(readAccent);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-accent", "style"] });

    return () => {
      observer.disconnect();
      themeObserver.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="pixel-wave" aria-hidden="true" />;
}

// Deterministic pixel pattern for cards that have no photo yet. It gives empty image slots an
// intentional, designed look instead of a grey placeholder.
export function PixelPanel({ label, seed = 1, className = "" }: { label: string; seed?: number; className?: string }) {
  const W = 26;
  const H = 18;
  const cells: JSX.Element[] = [];
  let state = seed * 7919 + 104729;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      state = (state * 9301 + 49297) % 233280;
      const n = state / 233280;
      const band = Math.sin(x * 0.55 + y * 0.9 + seed) * 0.5 + 0.5;
      if (n > 0.93) {
        cells.push(<rect key={`a${x}-${y}`} x={x} y={y} width={0.92} height={0.92} className="cell-accent" />);
      } else if (n > 0.74 && band > 0.35) {
        cells.push(<rect key={`d${x}-${y}`} x={x} y={y} width={0.92} height={0.92} className="cell-dim" />);
      }
    }
  }

  return (
    <div className={`pixel-panel ${className}`.trim()} aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" shapeRendering="crispEdges">
        {cells}
      </svg>
      <span>{label}</span>
    </div>
  );
}
