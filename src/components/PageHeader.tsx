import type { ReactNode } from "react";
import { Scramble } from "./motion";
import { PixelWave } from "./pixels";

// Title block used at the top of every inner page: animated pixel field, large title, short line.
export function PageHeader({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      <PixelWave dark={false} />
      <div className="wrap">
        <p className="label-mono page-kicker reveal">
          <span className="kicker-dot" aria-hidden="true" /> {label}
        </p>
        <h1 className="page-title">
          <Scramble text={title} />
        </h1>
        {children && <div className="page-sub reveal d1">{children}</div>}
      </div>
    </header>
  );
}

// Section label in the reference style: [N.01/05] -> LABEL with a rule that runs to the edge.
export function SectionLabel({ index, total, label }: { index: number; total: number; label: string }) {
  return (
    <p className="label-mono section-label reveal">
      <span className="sl-index">
        [N.{String(index).padStart(2, "0")}/{String(total).padStart(2, "0")}]
      </span>
      <span className="chev" aria-hidden="true">
        —&gt;
      </span>
      <span className="sl-label">{label}</span>
    </p>
  );
}
