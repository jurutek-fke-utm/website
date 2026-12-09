import { faq } from "../data/faq";
import { site } from "../data/site";
import { PageHeader, SectionLabel } from "../components/PageHeader";
import { FaqList } from "../components/FaqList";

export function Contact() {
  return (
    <>
      <PageHeader label="Contact" title="Contact">
        <p>Reach the committee by email or Telegram, or read the FAQ below.</p>
      </PageHeader>

      <section className="wrap section">
        <div className="split contact-split">
          <div>
            <SectionLabel index={1} total={3} label="Get in touch" />
            <ul className="contact-list">
              <li className="reveal">
                <span className="label-mono">Email</span>
                <a href={`mailto:${site.email}`} className="line-link" data-scramble>
                  <span className="scr" data-text={site.email}>
                    {site.email}
                  </span>
                </a>
              </li>
              <li className="reveal d2">
                <span className="label-mono">Address</span>
                <span>
                  {site.faculty}
                  <br />
                  {site.university}
                  <br />
                  {site.address}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <SectionLabel index={2} total={3} label="Follow us" />
            <ul className="contact-list">
              {site.socials.map((s, i) => (
                <li key={s.label} className={`reveal${i ? ` d${Math.min(i, 3)}` : ""}`}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="line-link" data-scramble>
                    <span className="scr" data-text={s.label}>
                      {s.label}
                    </span>
                    <span className="arrow">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="dark-section faq-section">
        <div className="wrap">
          <SectionLabel index={3} total={3} label="Questions" />
          <div className="section-head faq-head">
            <h2>
              Good to
              <br />
              <span className="accent-text">know.</span>
            </h2>
            <p>
              Who can join, how membership works and where to find recordings. If your question is
              not here, email the committee and we will answer it.
            </p>
          </div>

          <FaqList items={faq} />

          <a className="btn btn-outline-light faq-all" href={`mailto:${site.email}`} data-scramble>
            <span className="scr" data-text="EMAIL THE COMMITTEE">EMAIL THE COMMITTEE</span>
            <span className="arrow">↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
