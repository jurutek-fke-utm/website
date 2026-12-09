import { partnerNote, sponsorTiers } from "../data/partners";
import { PageHeader, SectionLabel } from "../components/PageHeader";

export function Partners() {
  return (
    <>
      <PageHeader label="Partners and sponsors" title="Partners">
        <p>{partnerNote}</p>
      </PageHeader>

      <section className="wrap section">
        <SectionLabel index={1} total={1} label="Sponsor tiers" />
        <div className="tiers">
          {sponsorTiers.map((t, i) => (
            <article key={t.tier} className={`card tier reveal${i ? ` d${i}` : ""}`}>
              <h3>{t.tier}</h3>
              <p className="muted">
                {t.slots} {t.slots === 1 ? "slot" : "slots"} available
              </p>
              <ul className="slot-list">
                {Array.from({ length: t.slots }, (_, n) => (
                  <li key={n}>Open slot</li>
                ))}
              </ul>
              <a className="btn btn-link" href="#contact" data-scramble>
                <span className="scr" data-text="ENQUIRE">ENQUIRE</span>
                <span className="arrow">→</span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
