# Rohit Maity — Portfolio

A quiet, text-led portfolio. It's where I present my work to myself and to anyone hiring: the projects I've built, the engineering behind them, what I write, a little about me, and what I'm going deep on right now.

I'm a backend & AI engineer (Python, FastAPI, Node.js, LangGraph). The site is deliberately minimal so the work does the talking: light type, greys plus one accent colour, a few images, and subtle motion.

**Live:** [portfolio2-mu-inky.vercel.app](https://portfolio2-mu-inky.vercel.app) · **Repo:** [watermelon588/portfolio-job](https://github.com/watermelon588/portfolio-job)

![The dice preloader landing on a theme](docs/screens/dice.webp)

## Five themes, one portfolio

The same content is presented in five different designs. On each visit a die rolls and picks one at random. A switcher in the bottom-right corner of every page lets you move between them.

| | |
|---|---|
| ![Paper](docs/screens/paper.webp) | ![Ledger](docs/screens/ledger.webp) |
| **01 · Paper**: Swiss, lowercase, hairlines | **02 · Ledger**: condensed type, project ledger |
| ![Signal](docs/screens/signal.webp) | ![Blueprint](docs/screens/blueprint.webp) |
| **03 · Signal**: dark, centred, one orange accent | **04 · Blueprint**: an all-blue CV layout |
| ![Dial](docs/screens/dial.webp) | ![The Projects catalog](docs/screens/projects.webp) |
| **05 · Dial**: serif and editorial | **Projects**: the filterable catalog, in every theme |

![The Agent Peeps case study in Signal](docs/screens/case.webp)

**Case pages** carry the engineering behind each project: architecture, the hard problems, numbers backed by the repository, screenshots and demo clips.

Screenshots taken 19 November 2026 at 1440 × 900.

## What's inside

- **Featured work:** Walkthru, TripVerse, SkyGuide AI, Neuron and Claimwise appear on each homepage, with a link to the complete collection.
- **Projects:** a dedicated, filterable catalog of all 12 projects in all five themes. It includes the featured projects, plus QA Content Engine, Agent Peeps, Yap Chat, Scribb, KOE, Shiori and Forcaster. Categories cover AI, ML & search, Full-stack and Backend. Every project has an engineering case study, repository links and live links where available.
- **Writing:** my articles on [Hashnode](https://zaxx-blog.hashnode.dev): [Building a Human-in-the-Loop AI Content Pipeline with FastAPI, Next.js and Postgres](https://zaxx-blog.hashnode.dev/building-a-human-in-the-loop-ai-content-pipeline-with-fastapi-next-js-and-postgres) (QA Content Engine), [How I built the harness around a claim-policy AI agent in 3 days](https://zaxx-blog.hashnode.dev/how-i-built-the-harness-around-a-claim-policy-ai-agent-in-3-days-from-scratch) (the Claimwise agent) and the three-part *Why does JavaScript feel so absurd?* series.
- **Blog:** a page in every theme (linked from the nav) listing each post with its Hashnode cover, opening sentences, date and read time.
- **About:** who I am, how I work, and what I'm currently going deep on.
- **Contact:** email, socials, résumé and a message form.

## Built with

Vite · vanilla JavaScript · GSAP · Lenis · vite-imagetools. The portfolio pages are static, with one Vercel Function (`api/traffic.js`) for the optional traffic counter.

## Editing

Everything is driven from three places, so changing the site rarely means touching a page:

| Change | Where |
|---|---|
| Any text: hero, projects, about, writing, contact | `src/config/content.js` |
| Colours, fonts, portrait and its filter per theme | `src/config/theme.js` |
| Images, demo clips and the résumé | `site-assets/` (folders are picked up automatically, in filename order) |
| Blog post covers | `site-assets/blog/<post-url-slug>.webp` (1600 × 1000) |

All five themes use the same profile photo from `site-assets/portraits/profile.png`. Replace that file to update the portrait everywhere; each theme keeps its own portrait size and visual treatment from `src/config/theme.js`.

Browser and Apple touch icons use clear, unfiltered exports of that same profile photo in `public/favicon-*.png`, `public/favicon.ico` and `public/apple-touch-icon.png`. The original-resolution public copy is `public/profile-share.png`; `public/portfolio-share.png` centers it on a 1200 × 630 share card. Regenerate these exports when the profile image changes. Favicon URLs include a version query to refresh the previous monogram.

Open Graph and X card metadata are emitted into every page's HTML by `vite.config.js`, so link-preview crawlers do not need JavaScript. Edit `src/config/site.js` for the public production origin, title and share-image URL. The production origin is `https://portfolio2-mu-inky.vercel.app`; update it when moving domains. `public/robots.txt` allows the public pages and Twitterbot. Shared case-study URLs use the portfolio profile image; their detailed content still loads in the browser.

Projects live at `/<theme>/projects.html`; case studies remain at `/<theme>/work.html?p=<slug>`. Catalog filters use `?category=ai`, `ml`, `development` or `backend`, survive refresh/back navigation and follow theme switching. Case pages include a category filter and project chooser.

To add a project, create a record in `content.work` with a unique `slug`, `sections`, `categories` and links, then add a shared thumbnail in `site-assets/thumbnails/<slug>.webp` and case media under each `site-assets/variants/<theme>/<slug>/`. Categories may overlap. New entries automatically join the catalog, filter counts, case chooser and next-project chain. The homepage selects the first five records in the array; reorder that array to change featured work. Source notes for the newer case studies are in `docs/projects/`.

Project options:

- **Case media:** the first file in a project folder is the cover. WebP is served as-is, PNG/JPG are converted to WebP at build time, and `.mp4` files render as muted, looping clips with controls that play only while on screen.
- **Links:** `links.live` and `links.github` become the case-page buttons. `links.sponsor` adds a small *Sponsor* link beside them and in the catalog row.
- **Extra links:** `links.blog` and `links.bluesky` add small links beside the buttons. An empty string is a placeholder that shows as *· soon*.
- **Live npm count:** a metric value of `<span data-npm="<package>" data-since="YYYY-MM-DD">fallback</span>` is replaced with the package's total npm downloads, fetched in the browser from npm's downloads API. The fallback stays if npm doesn't answer. Agent Peeps uses this.

Writing entries take `title`, `date`, `read`, `topic`, `url` and `excerpt` (the post's opening sentences, shown on the Blog page). The Blog page at `/<theme>/blog.html` matches a cover to each post by the last segment of its URL; a post without a cover still lists. Signal, Ledger and Dial show short labels: series posts set `part` (*Absurd JS — Part 2*), other posts set `short`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

Deploys to Vercel as a Vite project.

## Traffic counter

All five themes show the same totals at the bottom of the theme switcher menu. A visitor is a browser with a stored random ID. A visit starts on the first portfolio page load or after 30 minutes without another page load. The dice preloader redirects to the first counted page. Clearing site storage or using a different browser creates a new visitor.

To enable the counter, [connect Upstash Redis to the Vercel project](https://upstash.com/docs/redis/howto/vercelintegration) and redeploy to Production. The counter accepts either the Marketplace's `KV_REST_API_URL` and `KV_REST_API_TOKEN` or Upstash's `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` as server-side Production environment variables. The function uses `VERCEL_ENV` to identify production when available and otherwise checks the production origin in `src/config/site.js`. Counting begins with the first recorded production visit. The totals stay hidden if a page load cannot retrieve them.

---

© 2026 Rohit Maity · [GitHub](https://github.com/watermelon588) · [LinkedIn](https://www.linkedin.com/in/maity-rohit) · [X](https://x.com/turquoise_0904) · [Hashnode](https://hashnode.com/@zaxx) · maityrohit021@gmail.com
