import { activities } from "../data/activities";
import { clubGroups, departments, intro, pillars } from "../data/about";
import { faq } from "../data/faq";
import { allTools } from "../data/resources";
import { site } from "../data/site";
import { filterAndSort } from "../lib/activities";
import { formatDate } from "../lib/format";
import { CountUp, Scramble, TypeWriter } from "../components/motion";
import { PixelArt, PixelWave } from "../components/pixels";
import { SectionLabel } from "../components/PageHeader";
import { FaqList } from "../components/FaqList";

// The English name is typed out under the Malay title, for international students.
const typedWords = [site.englishName];

const pillarTags = ["SKILLS", "INDUSTRY", "ACADEMIC", "CAREER"] as const;
const pillarIcons = ["network", "industry", "book", "career"] as const;

const overview = [
  { href: "#about", title: "About", text: "Who we are, our vision and mission, our departments and the clubs in the faculty." },
  { href: "#activities", title: "Activities", text: "Workshops, talks, visits and competitions, filtered by category." },
  { href: "#resources", title: "Resources", text: "Tools and downloads for each electrical engineering department." },
  { href: "#gallery", title: "Gallery", text: "Photos from our events." },
  { href: "#partners", title: "Partners", text: "Industry partners and sponsors." },
  { href: "#contact", title: "Contact", text: "Reach us, follow our channels and read the FAQ." },
];

const latest = filterAndSort(activities, { category: "All", query: "", sort: "newest" }).slice(0, 3);
const stats = [
  { value: departments.length, label: "Electrical engineering departments" },
  { value: pillars.length, label: "Focus areas" },
  { value: clubGroups.reduce((n, g) => n + g.clubs.length, 0), label: "Clubs and chapters listed" },
  { value: allTools().length, label: "Recommended tools" },
];





function Hero() {
  return (
    <section className="hero-dark">
      <PixelWave />
      <div className="wrap hero-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="display">
              <span className="line">
                <Scramble text="Persatuan Pelajar" />
              </span>
              <span className="line">
                <Scramble text="Kejuruteraan" />
              </span>
              <span className="line line-accent">
                <Scramble text="Elektrik" />
              </span>
            </h1>
            <p className="typed-sub">
              <span className="typed-mark" aria-hidden="true">//</span>
              <span className="sr-only">{typedWords[0]}</span>
              <TypeWriter words={typedWords} />
              <span className="caret" aria-hidden="true" />
            </p>
            <p className="lede">{intro}</p>
          </div>

          <div className="hero-side reveal d1">
            <p className="motto-dark">
              {site.motto} <span>— {site.mottoEnglish}</span>
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="#activities" data-scramble>
                <span className="sq" aria-hidden="true" />
                <span className="scr" data-text="SEE ACTIVITIES">SEE ACTIVITIES</span>
                <span className="arrow">→</span>
              </a>
              <a className="btn btn-link-dark" href={site.telegram} target="_blank" rel="noreferrer">
                <span className="play" aria-hidden="true">▷</span>
                Join our Telegram
              </a>
            </div>
            <p className="hero-note label-mono">// Every FKE student is a member.</p>
          </div>
        </div>

        <div className="hero-foot">
          <p className="trust-dark">
            <span className="trust-dot" aria-hidden="true" />
            JURUTEK · Official Student Association Under FKE
          </p>
          <div className="hero-foot-actions">
            <p className="label-mono hero-coord">FKE · UTM Johor Bahru</p>
            <a className="scroll-cue" href="#what">
              <i aria-hidden="true" />
              SCROLL FOR MORE
              <span className="scroll-arrow" aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="dark-section faq-section">
      <div className="wrap">
        <SectionLabel index={4} total={4} label="Questions" />
        <div className="section-head faq-head">
          <h2>
            Good to
            <br />
            <span className="accent-text">know.</span>
          </h2>
          <p>
            Who can join, how membership works and where to find recordings. The full list is on the
            contact page.
          </p>
        </div>

        <FaqList items={faq.slice(0, 5)} />

        <a className="btn btn-outline-light faq-all" href="#contact" data-scramble>
          <span className="scr" data-text="ALL QUESTIONS">ALL QUESTIONS</span>
          <span className="arrow">↗</span>
        </a>
      </div>
    </section>
  );
}

export function Home() {
  const tickerItems = departments.map((d) => `${d.code} — ${d.name}`);
  const ticker = [...tickerItems, ...tickerItems];

  return (
    <>
      <Hero />

      <div className="ticker" aria-label="Departments JURUTEK serves">
        <div className="ticker-track">
          {ticker.map((t, i) => (
            <span className="ticker-item" key={i} aria-hidden={i >= tickerItems.length}>
              {t} <b>✱</b>
            </span>
          ))}
        </div>
      </div>

      <section className="wrap stats-wrap">
        <p className="label-mono stats-label reveal">// JURUTEK at a glance</p>
        <div className="stats">
          {stats.map((s, i) => (
            <div key={s.label} className={`stat reveal${i ? ` d${i}` : ""}`}>
              <strong>
                <CountUp to={s.value} />
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="what" className="wrap section">
        <SectionLabel index={1} total={4} label="What we do" />
        <div className="section-head">
          <h2 className="reveal">Learn by doing.</h2>
          <p className="reveal d1">
            Four focus areas shape the workshops, visits and competitions we run for FKE students.
          </p>
        </div>
        <div className="pillar-grid">
          {pillars.map((p, i) => (
            <article key={p.title} className={`pillar-card reveal${i ? ` d${Math.min(i, 3)}` : ""}`}>
              <div className="pillar-top">
                <PixelArt kind={pillarIcons[i]} />
                <span className="card-no">//{String(i + 1).padStart(3, "0")}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <span className="pillar-tag label-mono">{pillarTags[i]}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <SectionLabel index={2} total={4} label="Explore" />
        <div className="section-head">
          <h2 className="reveal">Find your way around.</h2>
          <p className="reveal d1">
            The archive, the tool list and the people behind the association, all in one place.
          </p>
        </div>
        <div className="grid-3">
          {overview.map((o, i) => (
            <a key={o.href} className={`card link-card overview-card reveal${i % 3 ? ` d${i % 3}` : ""}`} href={o.href}>
              <div className="card-top">
                <span className="card-no">//{String(i + 1).padStart(3, "0")}</span>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </div>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
              <span className="read-more">
                Open <span className="arrow">→</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <SectionLabel index={3} total={4} label="Latest activities" />
        <div className="section-head">
          <h2 className="reveal">Recently on the calendar.</h2>
          <a className="btn btn-outline btn-sm reveal d1" href="#activities" data-scramble>
            <span className="scr" data-text="ALL ACTIVITIES">ALL ACTIVITIES</span>
            <span className="arrow">↗</span>
          </a>
        </div>
        <div className="grid-3">
          {latest.map((a, i) => (
            <a key={a.id} className={`card activity-teaser reveal${i ? ` d${i}` : ""}`} href="#activities">
              <div className="card-top">
                <span className="tag-row">
                  <span className="tag">{a.category}</span>
                  {a.demo && <span className="tag tag-demo">Sample</span>}
                </span>
                <span className="mono-label">{formatDate(a.date)}</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.recap}</p>
              <span className="read-more">
                Read more <span className="arrow">→</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <Faq />

      <section className="cta">
        <div className="wrap">
          <div className="cta-frame reveal">
            <span className="cta-corner tl" aria-hidden="true" />
            <span className="cta-corner tr" aria-hidden="true" />
            <span className="cta-corner bl" aria-hidden="true" />
            <span className="cta-corner br" aria-hidden="true" />
            <PixelArt kind="bolt" className="cta-art" />
            <p className="label-mono">// Get involved</p>
            <h2>Join JURUTEK.</h2>
            <p className="cta-copy">
              Follow the Telegram channel for workshop announcements, openings and committee
              updates.
            </p>
            <div className="cta-actions">
              <a className="btn btn-accent" href={site.telegram} target="_blank" rel="noreferrer">
                <span className="sq" aria-hidden="true" />
                Join Telegram <span className="arrow">→</span>
              </a>
              <a className="btn btn-outline-light" href="#contact">
                Contact committee <span className="arrow">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
