import { useState } from "react";
import type { FaqItem } from "../types";

// Numbered, expandable FAQ rows. Shared by the home page (first five) and the contact
// page (the full list), so both use the same dark row language.
export function FaqList({ items, startOpen = 0 }: { items: FaqItem[]; startOpen?: number }) {
  const [open, setOpen] = useState(startOpen);

  return (
    <div className="faq-list">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <button
            key={f.question}
            type="button"
            className={`faq-row${on ? " on" : ""}`}
            aria-expanded={on}
            aria-controls={`faq-${i}`}
            onClick={() => setOpen(on ? -1 : i)}
          >
            <span className="faq-no">//{String(i + 1).padStart(2, "0")}</span>
            <span className="faq-q">{f.question}</span>
            <span className="faq-mark" aria-hidden="true">{on ? "−" : "+"}</span>
            <span className="faq-a" id={`faq-${i}`} aria-hidden={!on}>
              {f.answer}
            </span>
          </button>
        );
      })}
    </div>
  );
}
