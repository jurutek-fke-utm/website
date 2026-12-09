import { advisor, clubGroups, clubRule, departments, intro, mission, pdti, pillars, vision } from "../data/about";
import { site } from "../data/site";
import { PageHeader, SectionLabel } from "../components/PageHeader";

// Sidebar links scroll to a section without changing the hash, so the router keeps this page.
const jump = [
  ["intro", "Introduction"],
  ["mission", "Mission and vision"],
  ["pillars", "What we do"],
  ["advisor", "Advisor"],
  ["departments", "Departments"],
  ["clubs", "FKE clubs"],
  ["pdti", "PDTI"],
] as const;

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function About() {
  return (
    <>
      <PageHeader label="About JURUTEK" title="About">
        <p>{site.malayName}.</p>
      </PageHeader>

      <div className="wrap docs-layout">
        <aside className="side" aria-label="On this page">
          <p className="label-mono">On this page</p>
          {jump.map(([id, label]) => (
            <button key={id} type="button" className="side-link" onClick={() => scrollTo(id)}>
              {label}
            </button>
          ))}
        </aside>

        <div className="docs-body">
          <section id="intro" className="doc-section">
            <SectionLabel index={1} total={7} label="Introduction" />
            <p className="lead reveal">{intro}</p>
          </section>

          <section id="mission" className="doc-section">
            <SectionLabel index={2} total={7} label="Mission and vision" />
            <div className="two-col">
              <div className="reveal">
                <h3>Vision</h3>
                <p>{vision}</p>
              </div>
              <div className="reveal d1">
                <h3>Mission</h3>
                <p>{mission}</p>
              </div>
            </div>
            <div className="motto-band reveal">
              <span className="motto-dark-text">{site.motto}</span>
              <span>{site.mottoEnglish}</span>
            </div>
          </section>

          <section id="pillars" className="doc-section">
            <SectionLabel index={3} total={7} label="What we do" />
            <div className="grid-4">
              {pillars.map((p, i) => (
                <article key={p.title} className={`card reveal${i ? ` d${Math.min(i, 3)}` : ""}`}>
                  <span className="card-no">//{String(i + 1).padStart(3, "0")}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="advisor" className="doc-section">
            <SectionLabel index={4} total={7} label="Faculty advisor" />
            <div className="card reveal">
              <h3>{advisor.name}</h3>
              <p className="muted">{advisor.role}</p>
            </div>
          </section>

          <section id="departments" className="doc-section">
            <SectionLabel index={5} total={7} label="Faculty departments" />
            <div className="grid-3">
              {departments.map((d, i) => (
                <article key={d.code} className={`card reveal${i % 3 ? ` d${i % 3}` : ""}`}>
                  <h3>{d.name}</h3>
                  <ul className="speakers">
                    {d.programmes.map((prog) => (
                      <li key={prog}>{prog}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section id="clubs" className="doc-section">
            <SectionLabel index={6} total={7} label="FKE clubs" />
            <p className="reveal">{clubRule}</p>
            {clubGroups.map((g) => (
              <div key={g.title} className="group reveal">
                <h3>{g.title}</h3>
                <p className="muted">{g.note}</p>
                <div className="chips">
                  {g.clubs.map((c) => (
                    <span key={c} className="chip">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section id="pdti" className="doc-section">
            <SectionLabel index={7} total={7} label="PDTI" />
            {pdti.map((para) => (
              <p key={para} className="reveal">
                {para}
              </p>
            ))}
          </section>
        </div>
      </div>
    </>
  );
}
