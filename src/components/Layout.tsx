import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { site } from "../data/site";
import { pages, type Page } from "../router";
import { reduced, scrambleText, WIPE_MS } from "../lib/motion";
import { applyPrefs, loadPrefs } from "../theme";
import { ThemeButton } from "./ThemeButton";

const labels: Record<(typeof pages)[number], string> = {
  home: "Home",
  about: "About",
  activities: "Activities",
  resources: "Resources",
  gallery: "Gallery",
  partners: "Partners",
  contact: "Contact",
};

const titles: Record<Page, string> = {
  home: `${site.shortName} — ${site.englishName}`,
  about: "About",
  activities: "Activities",
  resources: "Resources",
  gallery: "Gallery",
  partners: "Partners",
  contact: "Contact",
  notfound: "Page not found",
};

// Bulb mark from the club logo.
// Two versions: the dark-outline bulb for light mode and the gold bulb for dark mode. CSS shows one.
function Mark() {
  return (
    <>
      <img className="brand-img logo-light" src="./brand/bulb.png" alt="" aria-hidden="true" />
      <img className="brand-img logo-dark" src="./brand/bulb-white.png" alt="" aria-hidden="true" />
    </>
  );
}

function Header({ current }: { current: Page }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  // Close the mobile menu whenever the page changes.
  useEffect(() => setOpen(false), [current]);

  // While the menu is open, lock the page behind it, close on Escape and move focus into it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap nav">
        <a href="#home" className="brand" aria-label={`${site.shortName} home`}>
          <Mark />
          <span>{site.shortName}</span>
        </a>
        <ul className="nav-links">
          {pages.map((p) => {
            const active = current === p;
            const label = active ? `<${labels[p].toUpperCase()}>` : labels[p].toUpperCase();
            return (
              <li key={p}>
                <a href={`#${p}`} aria-current={active ? "page" : undefined} className="nav-link" data-scramble>
                  <span className="scr" data-text={label}>
                    {label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <button
          ref={toggle}
          type="button"
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
      <nav ref={menu} id="mobile-menu" className={`mobile-menu${open ? " open" : ""}`} aria-label="Mobile">
        <ul>
          {pages.map((p, i) => (
            <li key={p}>
              <a href={`#${p}`} aria-current={current === p ? "page" : undefined}>
                <span>{labels[p]}</span>
                <span className="mobile-no" aria-hidden="true">//{String(i + 1).padStart(2, "0")}</span>
                <span className="arrow">→</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-foot">
          <a className="btn btn-primary" href={site.telegram} target="_blank" rel="noreferrer">
            <span className="sq" aria-hidden="true" />
            Join Telegram <span className="arrow">→</span>
          </a>
          <p className="label-mono">
            {site.faculty}
            <br />
            {site.university}
          </p>
        </div>
      </nav>
    </header>
  );
}

// Full-screen pixel wipe shown briefly whenever the page changes.
function PageWipe({ trigger }: { trigger: Page }) {
  const [active, setActive] = useState(false);
  const cells = useMemo(
    () =>
      Array.from({ length: 14 * 9 }, (_, i) => {
        const col = i % 14;
        const row = Math.floor(i / 14);
        return { delay: (col + row) * 0.018 + Math.random() * 0.12 };
      }),
    [],
  );

  useEffect(() => {
    if (reduced()) return;
    setActive(true);
    const id = window.setTimeout(() => setActive(false), WIPE_MS);
    return () => window.clearTimeout(id);
  }, [trigger]);

  if (!active) return null;
  return (
    <div className="wipe" aria-hidden="true">
      {cells.map((c, i) => (
        <i key={i} style={{ "--d": `${c.delay}s` } as CSSProperties} />
      ))}
    </div>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img className="footer-logo logo-light" src="./brand/logo.png" alt={`${site.shortName}: ${site.malayName}`} />
          <img className="footer-logo logo-dark" src="./brand/logo-white-red.png" alt={`${site.shortName}: ${site.malayName}`} />
          <p className="footer-note">
            {site.faculty}
            <br />
            {site.university}
          </p>
          <p className="footer-note">{site.address}</p>
        </div>
        <div>
          <p className="label-mono">Pages</p>
          <ul className="footer-list">
            {pages.map((p) => (
              <li key={p}>
                <a href={`#${p}`} data-scramble>
                  <span className="scr" data-text={labels[p]}>
                    {labels[p]}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label-mono">Contact</p>
          <ul className="footer-list">
            <li>
              <a href={`mailto:${site.email}`} data-scramble>
                <span className="scr" data-text={site.email}>
                  {site.email}
                </span>
              </a>
            </li>
            <li>
              <a href={site.telegram} target="_blank" rel="noreferrer">
                Telegram channel <span className="arrow">↗</span>
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="label-mono">Follow us</p>
          <ul className="footer-list">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" data-scramble>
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
      <div className="wrap fine">
        <span>© {year} Electrical Engineering Students' Association ({site.malayName})</span>
        <span className="fine-right">
          <span>{site.motto}</span>
          <button type="button" className="to-top" onClick={toTop}>
            Back to top ↑
          </button>
        </span>
      </div>
    </footer>
  );
}

export function Layout({ page, children }: { page: Page; children: ReactNode }) {
  // Hold the page back only until the fonts are ready on the first visit, so text never swaps in
  // during the wipe. A short timeout keeps the site visible if the font request stalls.
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    let alive = true;
    const show = () => {
      if (alive) setFontsReady(true);
    };
    const timer = window.setTimeout(show, 900);
    document.fonts?.ready.then(show).catch(show);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    document.title = titles[page] && page !== "home" ? `${titles[page]} · ${site.shortName}` : titles[page];
  }, [page]);

  // When the accent is set to auto, each page applies its own tone. An explicit choice persists.
  useEffect(() => {
    applyPrefs(loadPrefs(), page);
  }, [page]);

  // On every page change, the plain-text headings on the new page flicker through the wipe and settle.
  useEffect(() => {
    if (reduced()) return;
    const stops: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>("main h2, main h3").forEach((el) => {
      if (el.children.length > 0 || !el.textContent) return;
      stops.push(scrambleText(el, el.textContent, Math.round(WIPE_MS / 28)));
    });
    return () => stops.forEach((stop) => stop());
  }, [page]);

  // Hovering a [data-scramble] element scrambles its label once.
  useEffect(() => {
    if (reduced()) return;
    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-scramble]");
      if (!el || el.dataset.busy) return;
      const label = el.querySelector<HTMLElement>(".scr");
      if (!label) return;
      const text = label.dataset.text ?? label.textContent ?? "";
      el.dataset.busy = "1";
      scrambleText(label, text, 12);
      window.setTimeout(() => delete el.dataset.busy, 360);
    };
    document.addEventListener("mouseover", onOver);
    return () => document.removeEventListener("mouseover", onOver);
  }, []);

  // Scroll reveals: add .in to each .reveal element as it enters the viewport.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [page]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header current={page} />
      <PageWipe trigger={page} />
      <main id="main" className={fontsReady ? "page-shown" : "page-hidden"}>
        {children}
      </main>
      <Footer />
      <ThemeButton page={page} />
    </>
  );
}
