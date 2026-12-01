# QA Content Engine — case-study sources

Reviewed 1 December 2026 against [qa-content-pipeline at `47b7cbe`](https://github.com/watermelon588/qa-content-pipeline) (local checkout `../Vhoym AI - internship`). Live site: https://gpu.aiatlasindia.com. Bluesky: https://bsky.app/profile/watermelon588.bsky.social. The sitemap listed 3 published answers on 1 Dec 2026.

Copy rules for this entry: no internship, assignment or prize framing, and no reviewer names. Reviewers are "a named, independent cloud/DevOps engineer". The live site itself names them; the portfolio does not.

| Claim | Source |
| --- | --- |
| Who it's for, the pipeline, rules enforced in code | `README.md`, `docs/PROJECT_CONTEXT.md` §1 and §4 |
| Status column + one table of allowed moves, 409 otherwise | `api/core/status.py` |
| Stack Exchange + Hacker News APIs, ≤ 20 new per run, `ON CONFLICT DO NOTHING` | `api/questions/collect.py`, `sources/`, `walkthrough/walkthrough-technical.md` §3 |
| Ranking: 20 per call, ≤ 5 calls per run, scores clamped 0–10, duplicate loops dropped | `api/questions/rank.py` (`BATCH`, `MAX_BATCHES`) |
| 14 checked provider pages (6 Indian, 8 global) | `web/lib/sources.ts` (`KNOWN_SOURCES`) |
| Stdlib downloader, 300-char empty-page check, 60k/120k character budget | `api/drafts/sources.py` (`MIN_CHARS`, `MAX_CHARS`, `TOTAL_CHARS`) |
| Quote check, drop failing facts and the sentences citing them, ≤ 3 citations, 3 tries, 240 s budget | `api/drafts/draft.py` (`MAX_CITES`, `TRIES`, `BUDGET`) |
| One `llm()` over Gemini, Groq and OpenRouter; 150 s cap per strong model | `api/core/llm/models.py`, `client.py` (`BEST_PER_MODEL`) |
| Review links: `token_urlsafe(32)`, SHA-256 hash, 14 days, personal code via `compare_digest`, 1 s delay, 401/403, 30-day cookie | `api/review/review.py`, `router.py`, `experts.py`, `web/app/review/actions.ts` |
| Expert onboarding: reviewer guide with screenshots, welcome email + separate code email, ~10 min per answer | `docs/expert-guide/` (PDF, `emails.md`), `blog/hashnode-post.md` Step 6 |
| `final_drafts` view, before/after kept | `walkthrough/walkthrough-technical.md` §9, `api/db/schema.sql` |
| 20-answer cap, `LOCK TABLE pages` | `api/pages/pages.py` (`MAX_PAGES`), `api/pages/router.py` |
| GitHub Actions every 30 min + daily 06:00 IST; `FOR UPDATE SKIP LOCKED` | `.github/workflows/jobs.yml`, `api/social/jobs.py` |
| Bluesky: stdlib AT Protocol client, 300-char limit, byte link positions, bot label, no follow/like/repost/DM | `api/social/bluesky.py`, `social.py`, `setup.py`, `tests/test_social.py` |
| 12 AI crawlers + 6 assistant referrers, daily counts, no IP or user agent | `web/lib/aiTraffic.ts`, `web/proxy.ts` |
| GA4 on public pages only; GA4 / Search Console CSV uploads; AI suggests ≤ 3 next questions | `web/app/(site)/layout.tsx`, `api/stats/` |
| Sitemap, robots naming AI crawlers, llms.txt, JSON-LD built by code | `web/app/sitemap.ts`, `robots.ts`, `llms.txt/route.ts`; live files checked 1 Dec 2026 |
| 90 offline API tests (no network, database or LLM) | `api/tests/` (90 `def test_`), `docs/HANDOFF.md` S22 |
| ₹0 LLM bill (free tiers) | `blog/hashnode-post.md` ("The LLM bill was ₹0") |
| What broke: JS-drawn prices, `finish_reason=length`, Vercel 300 s, grouped citations, invalid workflow YAML | `docs/WRITEUP.md`, `blog/hashnode-post.md` |

- Not featured: sits sixth in `content.work`, right after Claimwise.
- Case media (same in all five themes): `01-live-site.webp`, a 1600 × 1000 headless capture of the live home hero (1 Dec 2026, cropped above the answer list so no reviewer name shows), then `02-ranked-questions.webp`, `03-fact-check.webp` and `04-bluesky-post.webp` from the repository's `blog/images/` (local test copy, no names).
- Thumbnail: Rohit's laptop mockup with the AI Atlas India mark, cleaned of leftover orange pixels under the laptop. See `site-assets/mockups/qa-content-engine/`.
- Links: `blog` is the Hashnode write-up, [Building a Human-in-the-Loop AI Content Pipeline with FastAPI, Next.js and Postgres](https://zaxx-blog.hashnode.dev/building-a-human-in-the-loop-ai-content-pipeline-with-fastapi-next-js-and-postgres) (1 Dec 2026, 16 min), also listed under Writing. `bluesky` is the section's automated account.
