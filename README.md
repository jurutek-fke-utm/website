# JURUTEK website

Official website of JURUTEK, the Electrical Engineering Students' Association (Persatuan Pelajar Kejuruteraan Elektrik) of the Faculty of Electrical Engineering (FKE), Universiti Teknologi Malaysia (UTM).

Content is in English, with Malay in brackets where it applies.

## Stack

- React 18 and TypeScript (strict)
- Vite 5
- Hash-based routing (no server rewrites needed, so it runs on GitHub Pages)
- Plain CSS with design tokens. Dark and light modes with a choice of accent colour.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

`npm run build` type-checks the project and then writes the static site to `dist/`.

## Where to edit content

Almost all text and data lives in `src/data/`:

| File | What it controls |
| --- | --- |
| `site.ts` | Name, motto, address, email, phone, social links |
| `about.ts` | Introduction, vision, mission, pillars, advisor, departments, FKE clubs, PDTI note |
| `activities.ts` | Activity archive entries (the Activities page and the homepage preview) |
| `resources.ts` | Software and tool links on the Resources page |
| `gallery.ts` | Gallery albums |
| `partners.ts` | Sponsor tiers and the partner note |
| `faq.ts` | FAQ entries on the Contact page |

Entries marked `[Sample]` or "To be confirmed" are placeholders and must be replaced before the site goes live.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. In the repository settings, open **Pages** and set **Source** to **GitHub Actions**.
3. Each push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.
