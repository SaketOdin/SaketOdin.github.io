# saketodin.github.io

**My portfolio website: plain HTML and CSS, built by one small Node script, with no packages to install.**

Live at <https://saketodin.github.io>.

## Contents

- [The problem](#the-problem)
- [The solution](#the-solution)
- [Architecture](#architecture)
- [High-level design](#high-level-design)
- [Low-level design](#low-level-design)
- [Design decisions](#design-decisions)
- [How to run](#how-to-run)
- [How to change things](#how-to-change-things)
- [Known limits](#known-limits)
- [Credits](#credits)

## The problem

My work is spread over more than twenty repositories. A recruiter or engineer has a minute or two and will not open them one by one. A CV lists skills but cannot show how a system works or what was measured.

Portfolio templates bring their own trouble: hundreds of packages that go out of date, and heavy pages for what is mostly text.

## The solution

One small website that answers three questions quickly: who I am, what I have built, and how well it works.

- **All text and project data sit in one file**, so an update is one edit.
- **A build script** turns that file into finished pages. There is nothing to install.
- **A check script** stops broken links, a missing project, or a private email address or phone number from being published.
- **Every push to `main`** builds, checks and publishes the site.

## Architecture

```mermaid
flowchart LR
    D["src/data.mjs<br/>all text and projects"] --> B["scripts/build.mjs"]
    C["src/style.css"] --> B
    P["public/<br/>images and font"] --> B
    B --> O["dist/<br/>finished pages"]
    O --> K{"scripts/check.mjs"}
    K -->|all good| G["GitHub Pages"]
    K -->|problem found| X["Build fails, the old site stays"]
```

## High-level design

| Part | What it is responsible for | Code |
|---|---|---|
| **Content** | Profile, jobs, skills, featured projects and the full project list | [`src/data.mjs`](src/data.mjs) |
| **Look** | Layout, colours and type | [`src/style.css`](src/style.css) |
| **Build** | Creates every page, the site map and the icon | [`scripts/build.mjs`](scripts/build.mjs) |
| **Check** | Tests the finished pages | [`scripts/check.mjs`](scripts/check.mjs) |
| **Preview** | A small local web server | [`scripts/serve.mjs`](scripts/serve.mjs) |
| **Publishing** | Builds, checks and publishes | [`.github/workflows/pages.yml`](.github/workflows/pages.yml) |

Pages: home, experience, projects, about, and one page for each featured project.

## Low-level design

### Step by step: the build

1. Empty `dist/`, then copy `public/` and the style file into it.
2. Read the content from `src/data.mjs`.
3. `page()` puts the shared frame (title, menu, footer, preview data for social sites) around each page's body.
4. `esc()` makes text safe to place in HTML.
5. `versioned()` adds a short fingerprint of the file to its address, so a browser never pairs a new page with an old saved style.
6. Write `robots.txt`, `sitemap.xml` and the icon.

### What the check looks for

| Check | Why |
|---|---|
| Every internal link leads to a real file | No dead ends |
| No id is used twice on a page | Menu links jump to the right place |
| No email address or phone number | The site is public |
| No `undefined` or `[object` in the text | A sign of missing data |
| All 21 projects are listed, each once | Nothing is forgotten |
| The dots in the attack picture match the measured results | The picture shows real numbers |

### Data

`SITE` (name, links) · `FIGURES` · `WORK_AI` · `JOBS` · `PRINCIPLES` · `EDUCATION` · `CERTS` · `AWARDS` · `SKILLS` · `FEATURED` (projects with their own page) · `GROUPS` (all 21 projects by topic).

## Design decisions

| Decision | Why |
|---|---|
| No framework and no packages | Nothing goes out of date, and the build takes moments |
| Content apart from code | Text can change without touching the layout |
| Check the finished pages, not the source | It tests what visitors really get |
| Font stored in the repository | No call to another company when someone opens the page |

## How to run

Needs Node 20 or newer.

```bash
npm run preview   # build and open http://localhost:4321
npm run check     # build, then check links and project data
```

Pushing to `main` publishes the site. In a new copy of the repository, first set **Settings > Pages > Source** to **GitHub Actions**.

## How to change things

- **Text and projects:** `src/data.mjs`
- **Look:** `src/style.css`
- **CV:** save it as `public/Saket-Gupta-CV.pdf`, and a Download CV button appears

## Known limits

- There is no contact form, because the site has no server.
- The project count (21) is fixed in the check. Change it there when you add a project.

## Credits

The font is [Geist](https://github.com/vercel/geist-font), under the SIL Open Font License 1.1 ([`OFL.txt`](public/fonts/OFL.txt)).
