import { useEffect, useRef, useState } from "react";
import { reduced, scrambleText, WIPE_MS } from "../lib/motion";

// Scrambles text into place. It runs for the whole page wipe, so the letters flicker while the
// cells clear and settle into the word.
export function Scramble({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current || reduced()) return;
    return scrambleText(ref.current, text, Math.round(WIPE_MS / 28));
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" ref={ref}>
        {text}
      </span>
    </>
  );
}

// Types each word out. With a single word it types once and holds, which avoids the
// type-delete-retype loop that looked like a glitch under the hero headline.
export function TypeWriter({ words, hold = words.length === 1 }: { words: string[]; hold?: boolean }) {
  const [text, setText] = useState(reduced() ? words[0] : "");

  useEffect(() => {
    if (reduced()) return;
    let wordIndex = 0;
    let chars = 0;
    let deleting = false;
    let timer = 0;
    const step = () => {
      const word = words[wordIndex];
      if (!deleting) {
        chars += 1;
        setText(word.slice(0, chars));
        if (chars === word.length) {
          if (hold) return;
          deleting = true;
          timer = window.setTimeout(step, 1800);
          return;
        }
        timer = window.setTimeout(step, 70);
      } else {
        chars -= 1;
        setText(word.slice(0, chars));
        if (chars === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timer = window.setTimeout(step, 400);
          return;
        }
        timer = window.setTimeout(step, 35);
      }
    };
    timer = window.setTimeout(step, 500);
    return () => window.clearTimeout(timer);
  }, [words, hold]);

  return <span aria-hidden="true">{text}</span>;
}

// Counts up from 0 once the number scrolls into view.
export function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      setN(to);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / 1200, 1);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return <span ref={ref}>{n}</span>;
}
