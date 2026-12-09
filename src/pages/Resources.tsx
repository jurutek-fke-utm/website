import { useState } from "react";
import { departments } from "../data/about";
import { deptLabels, deptTabs, toolsFor } from "../data/resources";
import { PageHeader, SectionLabel } from "../components/PageHeader";

// Cards are not given the .reveal class: reveals only run on page change, so tab switches would
// leave the new cards hidden.
export function Resources() {
  const [active, setActive] = useState("ALL");
  const list = toolsFor(active);
  const current = departments.find((d) => d.code === active);

  return (
    <>
      <PageHeader label="Resources" title="Resources">
        <p>Software and downloads for each electrical engineering department. Pick a department to see its tools.</p>
      </PageHeader>

      <section className="wrap section">
        <SectionLabel index={1} total={1} label="Tools by department" />

        <div className="filters" role="group" aria-label="Filter by department">
          {deptTabs.map((code) => (
            <button
              key={code}
              type="button"
              className="pill"
              aria-pressed={active === code}
              onClick={() => setActive(code)}
            >
              {deptLabels[code]}
            </button>
          ))}
        </div>

        <p className="muted tool-count">
          {current ? `${current.name}. ` : "All departments. "}
          {list.length} tools, including the shared ones.
        </p>

        <div className="grid-3">
          {list.map((t, i) => (
            <a
              key={`${t.scope}-${t.title}`}
              className="card link-card resource-card"
              href={t.href}
              target="_blank"
              rel="noreferrer"
            >
              <div className="card-top">
                <span className="card-no">//{String(i + 1).padStart(3, "0")}</span>
                <span className="mono-label resource-dept">{deptLabels[t.scope]}</span>
              </div>
              <h3>{t.title}</h3>
              <p>{t.description}</p>
              <span className="mono-label resource-licence">{t.licence}</span>
              <span className="read-more">
                Visit site <span className="arrow">↗</span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
