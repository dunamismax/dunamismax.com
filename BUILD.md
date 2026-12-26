# BUILD.md

Where dunamismax.com stands, what is decided, what is next, and the evidence
for every release. Start with **Now**. [AGENTS.md](AGENTS.md) says how to work;
this file records what is done.

## Now

| | |
| --- | --- |
| **Current work** | M.13 · retired poker site removed from the portfolio on 2026-12-26 at `c8a64d1` ([record](#portfolio-retirement-december-26-2026-utc)). M.12 · the retired Day by Word removed, live since 2026-12-23 12:53 UTC at `4d72914` ([record](#day-by-word-removed-december-23-2026-utc)); M.11 · vincentsawyer.org highlighted in the portfolio (D-12), live since 2026-12-16 00:50 UTC at `85e6046` ([record](#vincentsawyerorg-highlight-release-december-16-2026-utc)); M.10 · Apologetics, live since 00:39 UTC at `d2de091` ([record](#apologetics-portfolio-release-december-16-2026-utc)). Left in Phase 3: the copy questions in 3.4 (owner). Left in [Phase 2](#phase-2--review-follow-up-opened-november-30-2026): 2.13 and 2.14 (owner gate), 2.15 (owner), 2.16 and 2.17 (blocked on Q-3 and Q-4). |
| **Next step** | Ask the owner the copy questions in 3.4, and about link-preview metadata (2.13 `article:published_time`, 2.14 a preview image whose design they approve). Otherwise nothing is planned for an agent; the largest visible gap is the first posts (2.15, owner). |
| **In progress** | Nothing claimed. |
| **Open items** | Waiting on the owner: the copy questions in 3.4; link-preview metadata (2.13, 2.14); the first posts (2.15); whether anything should expire the pre-migration dumps (2.6, nothing does today); Q-3 and Q-4. |
| **Live site** | https://dunamismax.com. `/srv/www/dunamismax.com/current` → `c8a64d1`, `dunamismax` active on `/opt/node-26/bin/node`. Last recorded release was `4d72914` → `c8a64d1` on December 26, 2026 at 20:52 UTC. |
| **`main`** | `c8a64d1` (live) plus its release record, pushed to GitHub and Codeberg. |
| **Last updated** | 2026-12-26 |

## How to use this file

1. **Orient.** Read **Now**, then AGENTS.md. Check `git status --short --branch`
   and `git log -5 --oneline`; preserve unrelated work.
2. **Choose.** The owner's request comes first. Otherwise take **Next step**.
3. **Claim.** Put the step ID, a one-line goal and the date under
   **In progress**. One step at a time; parallel sessions claim different steps.
4. **Build and verify.** Meet every **Done when** criterion through the real
   entry point (the built server, the rehearsal, the live site) as well as the
   [gates](#gates).
5. **Record.** Tick what is verified and add an `Evidence:` line (commit and
   checks run, one or two sentences). Partial work stays unchecked with a
   `Remaining:` line.
6. **Advance.** Update **Now**, then prepend a [handoff](#handoff-log) entry.

You may split, add or reword unchecked steps; say why in the handoff. Do not
delete unfinished steps, lower criteria or change a settled decision without
the owner. Release records are dated and never rewritten; local records and
release records stay separate.

## Settled decisions

Decided with the owner. Build on them; change one only with the owner, and
record the change here with the date.

| ID | Decision |
| --- | --- |
| D-1 | **Stack** (owner, 2026-11-20): SvelteKit 3 · Svelte 5 · TypeScript · Tailwind CSS 4 · PostgreSQL 18 + Drizzle ORM · Node (adapter-node) · Caddy, replacing Astro (Phase 1). No further framework change. |
| D-2 | **Data** (owner, 2026-11-02): PostgreSQL is authoritative for posts. `src/db/schema.ts` and reviewed `drizzle/` migrations are the only schema source; `bin/schema.ts` is the only applier (Phase 0, live since `e1c292c`). No SQLite, Litestream or hosted database. |
| D-3 | **Script-free site:** zero browser JavaScript (`csr = false`), semantic HTML, the preserved stylesheet compiled by Tailwind CSS 4 without preflight, the existing CSP. **Amended by the owner, 2026-11-30:** the stylesheet and page layouts were redesigned on purpose (Phase 3). It is still one hand-written sheet, `src/styles/site.css`, compiled without preflight; still no script, font file, image or third-party asset; the CSP is unchanged. |
| D-4 | **Posts:** plain text, published through the independent publishing role and CLI. Visibility is the database-clock view `app.public_posts`; no rebuild, timer or cache for scheduled posts. |
| D-5 | **Hosting** (owner, 2026-11-02): self-hosted on the owner's Ubuntu server under systemd, behind the shared custom Caddy, with immutable releases and the shared deployment lock. DNS is owner-managed, DNS-only Cloudflare records; Caddy gets its own Let's Encrypt certificates. No DNS challenge, Caddy DNS plugin, token or proxy mode. Production runs as a systemd unit on `/opt/node-26/bin/node`, never in a container (owner, 2026-11-21, host web-platform contract); containers only for local development and tests. Releases fix forward: each is checked as a candidate before it takes traffic, and there is no way back to an older release (owner, 2026-11-21). |
| D-6 | **Python and Swift** only for a real project need or explicit request. Existing TypeScript operator tools stay TypeScript; no native app is planned. |
| D-7 | **Superseded:** the Next.js rewrite and the SQLite plan do not apply. |
| D-8 | **No public writes:** no admin, forms, accounts, tracking or new public API. |
| D-9 | **Releases** need the owner's authorization each time, and a fresh verified host backup before cutover. |
| D-10 | **Services and pricing** (owner, 2026-11-30; updated by the owner, 2026-12-11): the site offers the owner's work. A website is **$250** (raised from $100 on 2026-12-11) to design and build, which covers the initial site, the customer's feedback and tweaks until it is how they want it; then **$10 a month** for hosting on the owner's server and the domain name (when it is available and costs **$15 or less**). Development work of any other kind is offered by estimate. `src/lib/services.ts` is the one definition. The site stays without forms or accounts (D-8): enquiries go to the owner's email. |
| D-11 | **Résumé and personal details** (owner, 2026-11-30): the owner's résumé is published on the site as a PDF (`/resume.pdf`), and his résumé contact details (city, phone number, email address) and his side business may appear there and on About: "I'm a public person when it comes to things like this". Security practices, credentials, server addresses, backup locations and private communications stay private as before. |
| D-12 | **vincentsawyer.org is listed** (owner, 2026-12-15): an exception to the public-source rule of 2026-12-04. His father's ministry site is highlighted in the portfolio, on Home, on About and in the résumé, linked only to `https://vincentsawyer.org` and its App Store listing, because its GitHub and Codeberg repositories are private. Never link to its source. Every other private repository stays unlisted. |

## Open questions

Use the default until the owner decides otherwise.

| ID | Question | Default until decided |
| --- | --- | --- |
| Q-1 | ~~Retire the MySQL migration tooling?~~ | **Decided by the owner, 2026-11-21:** removed in M.5 (`bin/migrate-data.ts`, `migrate:data`, `mysql2`); MySQL is retired on the host and nothing else used them. |
| Q-2 | Prune the retained PHP/MySQL recovery material? | Keep as recovery evidence. Older release directories are expired by the host's `server-disk-cleanup` (it keeps five); they are not a way back. |
| Q-3 | Allow a strict Markdown subset in posts (headings, code blocks, lists, links)? It changes D-4. | Keep plain text. Step 2.16 stays unstarted until the owner decides; ask again once a few posts exist and the limit has been felt. |
| Q-4 | Add `/sitemap.xml`, a new public URL? | Not before the first post is published (2.15); then ask. Step 2.17. |

## Steps

- [x] **M.1 · Record the `fb9ea59` release.** Production `current` points at
  `fb9ea59` (*Use the current Ubuntu deployment paths and service names*), but
  the last release recorded here is `4fbdc4f`.
  - Done when: a dated release record below gives the evidence that exists for
    that cutover (time, checkpoint, schema step, host backups, service and
    public checks, rollback check), or says plainly which parts were not
    recorded; **Now** is updated.
  - Evidence: [record](#refresh-record-and-deployment-names-november-20-2026),
    written from a read-only host inspection (checkpoints, unit journal,
    candidates, backup history) and GitHub Actions. The inspection found a
    second unrecorded cutover, `4fbdc4f` → `aef964e`, and a host-side unit
    rename between the two; all three are in the record, with a list of what
    was not kept.
- [x] **M.2 · Release the portfolio updates on `main`.** Owner gate.
  `3605c15`, plus any committed portfolio recheck.
  - Done when: a release record below meets the
    [release record contents](#release-record-contents) and **Now** names the
    new live commit.

- [x] **M.3 · Boundary, test and release-evidence maintenance.** Found while
  reviewing the repository for M.1. No page, copy, route, schema or stylesheet
  change.
  - One definition of the HTTP boundary: `src/lib/http.ts` (security headers,
    methods, refusal message) and `SLUG_PATTERN`, used by `bin/server.ts`, the
    hook, the post route and the CLI in place of repeated literals.
  - Cache policy fix: `/robots.txt` and `/manifest.webmanifest` declared a
    five-minute cache in their endpoints, but prerendering drops endpoint
    headers and both were served no-store. `bin/server.ts` now sets it.
  - Tests: `tests/http.ts` pins the four security headers and the cache
    policy on eleven paths and a refused method (the checks each release did
    by hand); four new unit tests cover the portfolio inventory's structure,
    the slug grammar, the boundary constants and the date and XML helpers.
  - Release evidence: `cutover.sh` keeps `schema-step.log` and `completed-at`
    in the checkpoint and `prepare.sh` keeps `.candidate-rehearsal.log`, so a
    record can be written from files (M.1 could not recover these).
  - Tooling: `rehearse.sh` fails clearly when its web port is taken instead of
    testing whatever answers there, and takes `TEST_WEB_PORT`; `make verify`
    runs every gate; CI runs the shell checks it was documented to run. Home
    reads the latest post and the count in parallel.
  - Done when: every gate passes and the built pages are unchanged.
  - Evidence (local, Node 24.22.3, PostgreSQL 18): baseline
    gates green before the change (6 unit tests; 135 / 132 / 135 HTTP).
    After it, `make verify`: svelte-check 0 errors and 0 warnings, `db:check`,
    10 unit tests, production build, rehearsal 195 populated / 192 outage /
    195 recovered HTTP checks, `bash -n`, shellcheck, `git diff --check`.
    Thirteen responses from the built server compared byte for byte before
    and after: every body identical (the empty feed differs only in its
    build time), headers identical except the two cache headers above, no
    `<script>`. `cutover.sh` and `prepare.sh` run only on the host and are
    covered by syntax and shellcheck alone until M.4.
- [x] **M.4 · Release M.3.** Owner gate.
  - Done when: a release record below meets the
    [release record contents](#release-record-contents), cites the new
    checkpoint and candidate log files, and **Now** names the new live commit.
  - Evidence: owner-authorized; `eeeb06d` → `be15ef5` on November 21, 2026 at
    02:01:52 UTC,
    [record](#boundary-and-release-evidence-maintenance-november-21-2026-utc).
    The schema step and completion time were read from the checkpoint's new
    files and the candidate counts from `.candidate-rehearsal.log`.

- [x] **M.5 · Align with the host web-platform contract.** Owner request,
  2026-11-21; the contract is
  `/home/sawyer/github/ubuntu-vm-backup/docs/web-platform.md`. Tooling only: no
  page, copy, route, schema or stylesheet change.
  - Done when: `bin/web-conformance` passes; pnpm 12.18.0 with a committed
    `pnpm-lock.yaml` (from `pnpm import`), no npm anywhere; Node 26.13.1 in
    `.node-version`, `engines`, CI and the unit; `pg` and `@types/pg` 8.23.1,
    `@types/node` 26.6.6; `mysql2`, `bin/migrate-data.ts` and `migrate:data`
    gone; rollback gone (script, checkpoints, pointer, docs) and replaced by
    `deploy/build.sh` and `deploy/deploy.sh`; `/healthz` reports the release's
    `REVISION` and a real database check; the gates pass on Node 26; the first
    deploy with the new flow serves the commit from `/opt/node-26`.
  - Evidence: `1546441` and `f2cb23c` (release dependencies installed fresh:
    20 MB release instead of 147 MB); `web-conformance` conforms; released
    `be15ef5` → `f2cb23c` on November 21, 2026 at 15:39:56 UTC,
    [record](#host-contract-alignment-november-21-2026).

- [x] **M.6 · Correct portfolio cards that drifted.** Owner request,
  2026-11-21, after every site moved to the host contract: check the projects
  page against the repositories and the live server and fix what is no longer
  true. Card text only; no markup, route, schema or stylesheet change.
  - Done when: each changed card has dated evidence in
    [docs/portfolio.md](docs/portfolio.md); the counts in `tests/http.ts`
    still hold (15 cards, 6 featured); the gates pass; a release serves the
    corrected cards.
  - Changed: RiverMind Poker (its table server is TypeScript inside the
    SvelteKit service, Python trains the bots), Field Cadence (deployed as a development
    preview, not "nothing deployed"), Day by Word (the web version runs on
    SvelteKit and PostgreSQL at daybyword.com as a preview), C From The Ground
    Up (38 lessons in six parts, not 35 in five).
  - Evidence: `1e324bc` (cards and the dated evidence in
    `docs/portfolio.md`); gates and rehearsal passed; released `f2cb23c` →
    `1e324bc` on November 21, 2026 at 19:03 UTC,
    [record](#portfolio-corrections-november-21-2026).

- [x] **M.7 · Remove the two retired game projects.** Owner request,
  2026-11-27: two game projects were retired and taken off the host; remove
  every mention from the site.
  - Done when: their cards, featured places and Home, About and Projects copy
    are gone, with dated evidence in [docs/portfolio.md](docs/portfolio.md);
    `tests/http.ts` holds 13 cards and 6 featured; the gates pass; a release
    serves it.
  - Changed: Games & play holds RiverMind Poker alone; C From The Ground Up takes a featured place; Home, About and
    Projects copy no longer claim a Go game server. This step is an owner
    request, so the copy gates are met.
  - Evidence: `a1be687`; gates and rehearsal passed; released `1e324bc` →
    `a1be687` on November 27, 2026 at 00:35 UTC,
    [record](#retired-projects-removed-november-27-2026).

- [x] **M.8 · Highlight OwnRMM, add Rust From The Ground Up, audit public-only portfolio, and raise website pricing to $250.** Owner request, 2026-12-11.
  - Done when: `src/lib/projects.ts` lists all eight showcaseable public GitHub repos (and zero private or retired repos), with OwnRMM first and highlighted (`highlight: true`), Rust From The Ground Up added, and single-project flagship groups spanning full width cleanly; `src/lib/services.ts` sets `build: 250`, `hosting: 10`, `domainLimit: 15` (D-10 updated); Home, Services, Work, About, Blog, Contact and `resume/resume.html` → `static/resume.pdf` reflect the verified counts, public repos and pricing with no stale solver wording; `docs/portfolio.md`, `docs/content.md`, `README.md`, `tests/unit.test.ts` and `tests/http.ts` are updated; `make verify` and the 4-width × 2-scheme browser review pass; deployed to `ubuntu-vm` with a release record below.
  - Evidence: `132021d`; `make verify` (check 0/0, db:check, 13 unit tests, production build, rehearsal 254 / 246 / 254 HTTP, shell checks, `git diff --check`) and headless Chrome review across 48 views (6 pages × 4 widths × 2 schemes, 0 overflow, 0 `<script>`, 1 `<h1>` each); released `9cfa005` → `132021d` on December 11, 2026 at 20:32 UTC ([record](#ownrmm-highlight-rust-from-the-ground-up-and-250-pricing-release-december-11-2026)).

- [x] **M.9 · Refresh the visual identity and page layouts.** Owner request, 2026-12-11.
  - Done when: the shared mark, favicon, Home diagram, inner pages, project cards and two-page résumé share a visual system, with unchanged copy, links, prices and project claims. Pass the presentation and code gates.
  - Evidence: `make verify` on macOS: check (0 errors, 0 warnings), db:check, 13 unit tests, production build, PostgreSQL 18 rehearsal 341 / 333 / 341 HTTP checks (populated, outage, recovered; the suite now also pins the two marks, the page illustration, decorative-only SVG, unique IDs and resolvable fragments on every page, and the self-contained `/icon.svg`), shell checks, `git diff --check`. Browser review of the built server at 320, 375, 768 and 1440 px in light and dark across Home, Services, Work, About, Blog, Contact and 404: no horizontal overflow, one `<h1>`, no `<script>`. `/resume.pdf` rebuilt with `bash resume/build.sh` (2 pages, tagged, fonts embedded, extracted text identical to `304b29e`). Released `132021d` → `62403dd` on December 12, 2026 at 00:35 UTC ([record](#visual-redesign-release-december-12-2026-utc)).

- [x] **M.10 · Add Apologetics (apologetics.page) to the portfolio.** Owner request, 2026-12-15.
  - Done when: `src/lib/projects.ts` lists Apologetics in `group-apps` with evidence in `docs/portfolio.md`; Home, About and `resume/resume.html` → `static/resume.pdf` state the verified host count (nine public websites, one preview); `tests/http.ts` pins nine cards and the new links; `make verify` and the browser review pass; deployed with a release record below.
  - Evidence (local): `make verify` on macOS: check, db:check, unit tests, production build, PostgreSQL 18 rehearsal 344 / 336 / 344 HTTP checks (populated, outage, recovered), shell checks, `git diff --check`. Built server reviewed at 320, 375, 768 and 1440 px in light and dark on Home, Work and About: no horizontal overflow, no `<script>`, nine cards. `/resume.pdf` rebuilt with `bash resume/build.sh` (2 pages, tagged).
  - Released `62403dd` → `d2de091` on December 16, 2026 at 00:39 UTC ([record](#apologetics-portfolio-release-december-16-2026-utc)).

- [x] **M.11 · Highlight vincentsawyer.org in the portfolio.** Owner request, 2026-12-15 (D-12).
  - Done when: `src/lib/projects.ts` lists vincentsawyer.org (anchor `#vincent-sawyer`, website and App Store links, no source link) in `group-apps` and in Home's featured six, with evidence in `docs/portfolio.md`; About, the Work and Home copy and the résumé (PDF rebuilt) mention it, and nothing claims that every project has public source; `tests/http.ts` pins ten cards, the new links, the featured card and the absence of a source link; `make verify` and the browser review pass; deployed with a release record below.
  - Evidence (local): `make verify` on macOS: check, db:check, unit tests, production build, PostgreSQL 18 rehearsal 347 / 339 / 347 HTTP checks (populated, outage, recovered), shell checks, `git diff --check`. Built server reviewed at 320, 375, 768 and 1440 px in light and dark on Home, Work and About: no horizontal overflow, no `<script>`, ten cards, the vincentsawyer.org card linking only to the website and App Store, featured on Home. `/resume.pdf` rebuilt with `bash resume/build.sh` (2 pages, tagged).
  - Evidence (release): released `d2de091` → `85e6046` on December 16, 2026 at 00:50 UTC ([record](#vincentsawyerorg-highlight-release-december-16-2026-utc)).

- [x] **M.12 · Remove the retired Day by Word.** Owner request, 2026-12-23.
  - Done when: no page, the résumé or its PDF names the project, the counts are nine cards, eight public websites and one App Store app, `tests/http.ts` refuses the name, and the release is recorded below.
  - Evidence (local): check, db:check, unit tests, production build, PostgreSQL 18 rehearsal 347 / 339 / 347 HTTP checks, shell checks and `git diff --check`. `/resume.pdf` rebuilt (2 pages, tagged). After the release Home and Work were checked live at 320 px, and Home and Services at 1440 px: no horizontal overflow.
  - Evidence (release): released `85e6046` → `4d72914` on December 23, 2026 at 12:53 UTC ([record](#day-by-word-removed-december-23-2026-utc)).

- [x] **M.13 · Remove the retired poker site.** Owner request, 2026-12-26.
  - Home, Work, Services, About, Blog, metadata and the résumé no longer promote the site. Work has eight projects and Home features six.
  - `make verify` passed on macOS. See the [release record](#portfolio-retirement-december-26-2026-utc).

### Phase 2 · Review follow-up (opened November 30, 2026)

From a code review of `97a2f85`. Every finding below was rechecked on November
30, 2026 against the code, and where a step says so against the live site and
a read-only look at the host. The review found the design sound (three
least-privilege roles, checked migrations, the rehearsal, fix-forward
deploys); this phase is the list of what it found to fix or improve. Nothing
here changes a settled decision unless the owner answers Q-3.

Baseline when the phase opened (Mac, Node 26.13.1, pnpm 12.18.0):
`pnpm run check` 0 errors and 0 warnings, `pnpm run db:check`, 10 unit tests.
The build, rehearsal, shell checks and audit were not run in that session.

File and line references are to `97a2f85`; recheck them before editing. Each
step carries one tag:

- **Agent**: do it. Committing and releasing stay owner gates (AGENTS.md
  section 2).
- **Presentation**: an agent step that also needs the browser review gate
  (320, 375, 768 and 1440 px, light and dark).
- **Owner gate**: get the owner's approval of the named thing first.
- **Owner**: only the owner can do it.

#### Honesty first

- [x] **2.1 · Fix internal doc drift.** Agent.
  - `README.md:16` says "fifteen projects in five groups"; the inventory has
    thirteen since M.7.
  - `AGENTS.md:342` says `TEST_WEB_PORT` replaces 4322; `deploy/rehearse.sh:8`
    has defaulted to 54311 since M.5 (`README.md:98` is already right).
  - Done when: both read correctly; a search of README, AGENTS and the
    undated parts of `docs/` for "fifteen" and "4322" finds nothing stale;
    `git diff --check`.
  - Evidence: `c8b25f8`, released in `1a35f90` on 2026-11-30 ([record](#phase-2-release-november-30-2026)). README says thirteen projects;
    AGENTS.md names 54311. The search finds neither word outside dated records;
    `git diff --check` clean.

- [x] **2.2 · Correct the public copy left stale by M.6 and M.7.** Owner gate:
  the wording. The most important step here (priority 1, Honest). No card in
  `src/lib/projects.ts` lists Go in its stack, and the only game project is
  RiverMind Poker, whose table server is TypeScript with bots trained in
  Python ([evidence](docs/portfolio.md)). These places still say otherwise:
  - `src/lib/config.ts:7`, the site description: "Go and Python game
    servers". It is the default meta description, the Open Graph and Twitter
    descriptions, the manifest description and the feed's channel description
    (`src/lib/rss.ts:9`).
  - `src/routes/blog/+page.svelte:8`, the lede: "Go and Python game servers".
  - `src/routes/+layout.svelte:70`, the footer copy on every page: "game
    servers", and "Go" in the language list. (Line 98, the colophon, is
    correct.)
  - `src/routes/+page.svelte:17`: "eight public websites" (seven public
    websites and four `noindex` previews when last counted; recount on the
    host). Line 26: "Go" as a `stack-chip--strong` primary chip. Line 117:
    "game servers".
  - `src/routes/about/+page.svelte:6`: "Go and Python on the server". Line
    64: "Authoritative game servers". Line 65: Alembic. Line 80: "reach for
    Go, Python, or Swift" (Home line 16 already says "Python and Swift").
    Line 63 lists Go among the languages.
  - `src/routes/about/+page.ts:3`, the About meta description: "game
    servers".
  - `src/lib/projects.ts:210`, the Games & play summary: "Game projects with
    real servers behind them", for a group that now holds one card. The
    single card also leaves the second column empty from 768 px up. Default:
    keep the group and make the summary singular.
  - Whether Go stays as a skill the owner has (About line 63) is the owner's
    statement about their own experience. The fix is for claims that the
    site's current projects use it.
  - Do: send the owner one message with exact replacement wording for every
    line above, then apply what they approve.
  - Done when: the approved wording is in; `docs/portfolio.md` has a dated
    entry for the claims; `tests/http.ts` pins text that is still true (it
    pins "SvelteKit and TypeScript web development" on `/about`); a search of
    `src/` for "Go and Python", "game servers", "eight public" and "Alembic"
    finds only what the owner chose to keep; the gates pass; a release serves
    it, and its public check reads the live pages, the manifest and the feed.
  - Done so far (2026-11-30): the owner approved the proposed wording as
    suggested. Site description (meta, Open Graph, manifest, feed), Blog lede,
    footer, Home ("seven public websites, three development previews, a live
    poker table server"; no Go chip), About (no Go-on-the-server claim, the
    poker table server, no Alembic) and the Games & play summary changed. Go
    stays in About's language list: the owner's skill, not a project claim,
    and the proposal left it unchanged. Dated entry in `docs/portfolio.md`.
    `tests/http.ts` pins the new Home text, the manifest and feed
    descriptions, and the absence of "game servers", "Go and Python", "eight
    public" and "Alembic" on every page. `make verify`: 212 / 204 / 212 HTTP.
  - Evidence: `1a35f90`, released 2026-11-30 at 13:05:51 UTC
    ([record](#phase-2-release-november-30-2026)). Over public HTTPS: Home
    reads "seven public websites, three development previews, a live poker
    table server"; the manifest and the feed carry the new description; Home,
    About, Projects, Contact, Blog and the 404 page contain none of the stale
    phrases.

- [x] **2.3 · Make the footer year agree on every page.** Owner gate: the
  wording. Settle it before January 1, 2027.
  - `src/routes/+layout.svelte:97` renders `new Date().getUTCFullYear()`.
    Home, Blog and posts compute it on each request; About, Contact and
    Projects are prerendered and keep the year of the build. From January 1,
    2027 until the next release the two sets would disagree (2027 and 2026).
    The live About page read "© 2026 Stephen Sawyer." on November 30, 2026.
  - Default: drop the year ("© Stephen Sawyer."), which cannot drift. The
    alternative is a release early each January.
  - Done when: every page renders the same line whatever the date; if the
    wording changed, the owner approved it; the footer passes the browser
    review.
  - Done so far (2026-11-30): owner-approved "© Stephen Sawyer." on every
    page; `tests/http.ts` pins it on Home, About, Projects and Contact.
    Headless Chrome on Home, Projects, About, Contact, Blog and the 404 page
    at 320, 375, 768 and 1440 px in both schemes: footer text identical
    everywhere, no horizontal overflow, no `<script>` (only the off-screen
    skip link and nav link the baseline also has).
  - Evidence: `1a35f90`, released 2026-11-30; over public HTTPS every one
    of Home, About, Projects, Contact, Blog and the 404 page reads
    "© Stephen Sawyer.".

#### Code and deploy hardening

- [x] **2.4 · Enforce the 180-character slug limit at the HTTP boundary.**
  Agent.
  - `SLUG_PATTERN` has no length limit; only `validateSlug` adds `<= 180`
    (`src/lib/validation.ts:4-5`). `bin/server.ts:23` and
    `src/routes/blog/[slug]/+page.server.ts:7` test the pattern alone, so
    `/blog/` followed by a longer slug passes the allowlist and reaches
    `posts.find` and a PostgreSQL query. The column is `varchar(180)`, so it
    can never match. The cost is small (a parameterized query, bounded by
    Node's request-line limit), but the allowlist should equal the grammar.
  - Do: export `isValidSlug(slug)` (length and pattern) and use it in
    `bin/server.ts`, the post route and `validateSlug`.
  - Done when: a unit test covers 180 and 181 characters through
    `isValidSlug`; `tests/http.ts` has `/blog/` plus a 181-character slug in
    its 404 list; the rehearsal passes; `docs/architecture.md` and AGENTS.md
    section 7 name the helper where they name the slug grammar.
  - Evidence: `c8b25f8`, released in `1a35f90` on 2026-11-30 ([record](#phase-2-release-november-30-2026)). `isValidSlug` and `SLUG_MAX_LENGTH` in
    `src/lib/validation.ts`, used by `bin/server.ts`, the post route and
    `validateSlug`; the unit test covers 180 and 181 characters (plain and
    hyphenated) and pins that the pattern alone has no limit. `/blog/` plus 181
    characters is in the 404 list, so it now answers 404 even during the
    outage pass (it used to reach the database). Rehearsal 202 / 195 / 202.

- [x] **2.5 · Do not append to a response that has already started.** Agent.
  - `bin/server.ts:25-29`: if the handler rejects after headers are sent,
    `res.end('Please try again shortly.')` adds plain text to a partial HTML
    or XML body.
  - Do: destroy the response when `res.headersSent`; otherwise answer 500
    with the message, as now.
  - Done when: both paths are in the code and the gates and rehearsal pass.
    The HTTP checks cannot trigger this path; say in `Evidence:` how it was
    exercised (for example a unit test of the extracted error handler) or
    that it was not.
  - Evidence: `c8b25f8`, released in `1a35f90` on 2026-11-30 ([record](#phase-2-release-november-30-2026)). The handler's failure path is
    `failResponse` in `src/lib/http.ts` (500 and the message before headers,
    `destroy()` after). A unit test drives both paths with a fake response; the
    path was not triggered through the real server, which the HTTP checks
    cannot do. Gates and rehearsal pass.

- [x] **2.6 · Write the pre-migration dump atomically, and confirm its
  retention.** Agent for the script; retention belongs to ubuntu-vm-backup.
  - `deploy/deploy.sh:42` streams `pg_dump` straight to
    `pre-migrate-<commit>.dump`, so an interrupted dump leaves a partial file
    under the name of a good one.
  - Do: write to `pre-migrate-<commit>.dump.tmp` in the same directory under
    the same umask, `mv -f` it on success, and remove a leftover `.tmp`
    first. The final path and mode stay as the host contract gives them
    (section 8, step 3).
  - Retention: on November 30, 2026 `/var/backups/dunamismax.com/` held three
    dumps, one for each deploy since November 21 (21,568 bytes each), and a
    search of `/usr/local/sbin/server-disk-cleanup` found no mention of
    `pre-migrate` or `/var/backups`. Whether anything expires them is
    unverified. Confirm it in ubuntu-vm-backup; if nothing does, raise it
    with the owner there. Do not delete dumps by hand.
  - Done when: the script passes `bash -n` and shellcheck; the next release
    record shows the dump under its final name with no `.tmp` left; the
    retention answer is recorded here, and in `docs/production.md` if a rule
    exists.
  - Done so far (`c8b25f8`, released in `1a35f90` on 2026-11-30 ([record](#phase-2-release-november-30-2026))): `deploy/deploy.sh` writes
    `pre-migrate-<commit>.dump.tmp` under the same umask, removes a leftover
    first, renames it on success and prints the final name and size; `bash -n`
    and shellcheck pass; `docs/production.md` describes it.
  - Retention answer (read-only host check, 2026-11-30): nothing expires
    them. `server-disk-cleanup` prunes only `/root` state directories,
    `~/web-work` and `~/web-candidates`; `dunamismax-backup` writes
    `/var/backups/dunamismax` (no `.com`) and its unit can write nowhere else
    under `/var/backups`; the host contract (`docs/web-platform.md` section 8,
    step 3) and `docs/BACKUPS.md` name the dump path but no retention. Three
    dumps of 21,568 bytes, so it is not urgent.
  - Evidence: the `1a35f90` deploy printed `Pre-migration dump
    /var/backups/dunamismax.com/pre-migrate-1a35f90….dump (21568 bytes)`, and
    the directory then held four dumps under their final names, mode 0600, and
    no `.tmp` ([record](#phase-2-release-november-30-2026)).
  - Open, for the owner in ubuntu-vm-backup: whether anything should expire
    these dumps. Do not delete them by hand.

- [x] **2.7 · Remove dead files.** Agent.
  - `deploy/strip-caddy-blocks.awk`: nothing in the repository refers to it
    since M.5 moved Caddy updates to `caddy-apply`.
  - `storage/.gitkeep` and `.gitignore:11-12`: nothing reads or writes
    `storage/`. Keep `/storage/drafts/test.txt` in the 404 list of
    `tests/http.ts`. First confirm that the host backup inventory
    (`config/applications.json` in ubuntu-vm-backup) and `web-conformance` do
    not expect the directory.
  - Optional: `deploy/Caddyfile` mixes spaces (lines 2, 6 and 17) with tabs.
    Any byte change makes the next deploy run `caddy-apply`
    (`deploy/deploy.sh:91-93`), so change it only in a release where that is
    wanted, and validate the result with the host's Caddy binary.
  - Done when: the files are gone and the gates pass, including the shell
    checks.
  - Evidence: `c8b25f8`, released in `1a35f90` on 2026-11-30 ([record](#phase-2-release-november-30-2026)). `deploy/strip-caddy-blocks.awk`,
    `storage/.gitkeep` and the two `.gitignore` lines are gone; a read-only
    host check found no `storage` in ubuntu-vm-backup's
    `config/applications.json` or `bin/web-conformance`. `/storage/drafts/test.txt`
    stays in the 404 list. Gates and shell checks pass. `deploy/Caddyfile` was
    left alone (optional; it would trigger `caddy-apply`).

- [x] **2.8 · Let `dunamismax-posts validate` check a post that does not
  exist yet.** Agent.
  - `src/lib/publisher.ts:19-20`: `validate` selects the row first and fails
    with "Post not found", so a new draft cannot be checked before `create`.
  - Do: when the command is `validate` and the slug is new, validate the
    supplied fields as `create` would, write nothing, and say the slug is
    new.
  - Done when: `tests/database.ts` covers `validate` on a new slug (valid
    input, invalid input, no row created) and on an existing slug (behavior
    unchanged); `docs/content.md` describes it; the rehearsal passes; no post
    body or credential appears in any output.
  - Evidence: `c8b25f8`, released in `1a35f90` on 2026-11-30 ([record](#phase-2-release-november-30-2026)). `changePost` returns `{post, isNew}`;
    `validate` on a missing slug checks the fields as `create` would, writes
    nothing and the CLI says "new slug". `tests/database.ts` covers a valid new
    slug, a missing title and a missing body (no row created, no body in
    stdout or stderr) and an existing slug (unchanged, still validated with its
    stored fields). `docs/content.md` and the CLI help describe it. Rehearsal
    passes.

- [x] **2.9 · Rename the card accent flag.** Agent.
  - `Project.featured` (`src/lib/projects.ts:23`, set only on RustDesk at
    line 134) adds the accent top border through `project-card--featured`.
    `featuredProjects` (line 242) is something else: the six cards on Home.
  - Do: rename the property to `highlight`. The class name can stay.
    Whether other cards should carry the border is the owner's decision
    about the look; default: unchanged.
  - Done when: the built Home and Projects HTML is byte-identical before and
    after; the unit tests are updated; the gates pass.
  - Evidence: `c8b25f8`, released in `1a35f90` on 2026-11-30 ([record](#phase-2-release-november-30-2026)). `Project.highlight`; the unit test pins it
    to RustDesk alone. The baseline build and the 2.4–2.9 build served from one
    populated disposable database answered 13 paths (Home, Projects, About,
    Contact, Blog and page 2, a post, the feed, a 404, robots, manifest,
    stylesheet, icon) byte for byte the same.

#### Presentation and accessibility

- [x] **2.10 · Keep the active desktop nav label level with the others.**
  Presentation.
  - `src/styles/site.css:162-171`: `.desktop-nav a.is-current::after` is in
    normal flow, so the active link is taller and its label is centered
    higher. Measured on the live site at 1440 px on November 30, 2026: the
    active label's text top is at 20.09 px and the other three at 24.29 px;
    the link boxes are 43.27 px and 34.88 px tall.
  - Do: `position: relative` on `.desktop-nav a` and an absolutely
    positioned `::after`.
  - Done when: all four labels share one text top at 768 and 1440 px in both
    schemes, with each page in turn as the current one; the indicator is
    still visible; the header height before and after is noted; browser
    review.
  - Evidence: `c8b25f8`, released in `1a35f90` on 2026-11-30 ([record](#phase-2-release-november-30-2026)). `.desktop-nav a { position: relative }` and
    an absolute `::after` (2 px, inset 0.9 rem, at the link's bottom edge).
    Headless Chrome against the baseline and new builds, Home, Projects, Blog,
    About and Contact at 768 and 1440 px in both schemes: before, the current
    label's text top was 19.58 px and the others 23.77 px (links 43.25 and
    34.86 px); after, every label is at 19.58 px and every link 34.86 px. The
    header was 66.63 px on pages with a current link and 58.23 px on Home; it
    is now 58.23 px on every page. The bar keeps its color and width (within
    0.03 px). Looked at in the browser pane at 1440 light and 768 dark. 320 and
    375 px use the mobile nav, which is unchanged.

- [x] **2.11 · Give blog cards real headings and dates.** Presentation.
  - `src/routes/blog/+page.svelte:10`: each post title is a
    `<span class="post-card__title">`, so heading navigation skips every
    post. Use `<h2 class="post-card__title">` with a reset in the stylesheet
    so the card looks the same.
  - `src/lib/components/LatestCard.svelte:9`: the date is plain text. Wrap
    it in `<time datetime="…">` as `/blog` and the post page do.
  - Done when: the populated HTTP checks assert an `<h2>` per post on `/blog`
    and a `<time datetime=` in Home's latest card; every page still has one
    `<h1>`; the cards' computed styles are unchanged; the rehearsal passes;
    browser review with posts present (production has none, so use the
    rehearsal data or a local database).
  - Evidence: `c8b25f8`, released in `1a35f90` on 2026-11-30 ([record](#phase-2-release-november-30-2026)). `<h2 class="post-card__title">` with a
    reset (`margin`, `line-height`, `letter-spacing`, `overflow-wrap`,
    `unicode-bidi`); Home's latest card wraps its date in
    `<time datetime="YYYY-MM-DD">`. Populated HTTP checks assert ten `<h2>`s
    for ten cards and one `<h1>` on `/blog`, one `<h1>` on a post, and the
    `<time>` in the latest card. On the rehearsal data, every computed property
    and box of the first post title and of the latest card and its spans is
    identical before and after at 320, 375, 768 and 1440 px in both schemes
    (box positions compared at 320 and 375 px, where 2.10 does not move the
    page). Rehearsal passes.

- [x] **2.12 · Tidy the preserved stylesheet.** Presentation. A deliberate
  change to a preserved file: prove that nothing renders differently.
  - Unused selectors: `.nav-card`, `.nav-card-grid`, `.nav-card__title`,
    `.nav-card__detail` and `.post-tags` (`src/styles/site.css` lines 292,
    455, 469, 503, 508-509, 516, 524-525, 596 and 739). No markup uses them.
  - Redundant: `@media (max-width: 420px)` at lines 756-758 sets the padding
    that the `max-width: 767px` rule at lines 759-761 sets again.
  - Classes in markup with no rule: `profile-contact`
    (`src/routes/about/+page.svelte:7`), `brand-word` and
    `footer-brand-block` (`src/routes/+layout.svelte:50` and `:65`). Drop the
    class or add a rule only where one is wanted; default: rendering stays
    as it is.
  - Done when: the computed styles and box sizes of every element on Home,
    Projects, About, Contact, Blog and the 404 page are identical before and
    after at the four widths in both schemes (the method of the Phase 1
    local record); the compiled `/css/site.css` is smaller; the gates pass.
  - Evidence: `c8b25f8`, released in `1a35f90` on 2026-11-30 ([record](#phase-2-release-november-30-2026)). The `.nav-card*` and `.post-tags` selectors
    and the `max-width: 420px` block are gone; `profile-contact`, `brand-word`
    and `footer-brand-block` were dropped from the markup (rendering stays).
    Measured on its own, before 2.10 and 2.11: headless Chrome compared every
    element's full computed style (and `::before`, `::after`, `::marker`) and
    box on Home, Projects, About, Contact, Blog (populated) and the 404 page at
    320, 375, 768 and 1440 px in light and dark: all 48 identical, no
    horizontal overflow, no `<script>`. `/css/site.css` went from 21,213 to
    20,823 bytes (20,969 with the 2.10 and 2.11 rules).

#### Metadata

- [ ] **2.13 · Emit `article:published_time` on posts.** Owner gate:
  metadata.
  - `src/routes/+layout.svelte:31-37` emits `og:type` `article` for a post
    but no time. Pass the ISO time through the page `meta` from
    `src/routes/blog/[slug]/+page.server.ts`.
  - Done when: the populated HTTP checks assert the tag on a post and its
    absence elsewhere; the rehearsal passes.

- [ ] **2.14 · Add a link-preview image.** Owner gate: branding and
  metadata.
  - `static/` holds only `icon.svg`; there is no `og:image`, and
    `twitter:card` is `summary`. Most unfurlers ignore SVG, so shared links
    show no image.
  - Do: one self-hosted 1200×630 PNG whose design the owner approves;
    `og:image` as an absolute URL from `APP_URL`, with width, height and alt;
    `twitter:card` `summary_large_image`. Add the path to `routes` and
    `cachePolicy` in `bin/server.ts` and to the content-type and cache pins
    in `tests/http.ts`.
  - Done when: the tags are on every 200 page and absent from error pages;
    the image answers 200 with the pinned headers; the gates and rehearsal
    pass; no third-party asset is involved.

#### Content and owner decisions

- [ ] **2.15 · Publish the first posts.** Owner.
  - The review's largest gap between the engineering and what a visitor
    sees: production had 0 posts at the November 27 release, so `/blog`
    shows the empty state. Two or three short technical posts would do; the
    review suggested why the site is script-free SvelteKit with
    least-privilege PostgreSQL roles, and how the age-encrypted backups and
    isolated restore checks work.
  - An agent may help draft in conversation if the owner asks. Drafts never
    go into the repository, a log or a report. Publishing uses
    `dunamismax-posts` on the host ([docs/content.md](docs/content.md)).
  - Done when: at least one post is public and `/blog`, the feed and Home's
    latest card show it over public HTTPS; record the date here, not the
    content.

- [ ] **2.16 · A strict Markdown subset for posts.** Blocked on Q-3, which
  changes D-4. Default: do not build it.
  - `src/lib/text.ts:3-5` turns blank lines into paragraphs and newlines
    into breaks, and nothing else: no subheadings, code blocks, lists or
    links. `src/styles/site.css:598-655` already styles those elements
    inside `.post-body`.
  - If the owner approves: server-side only; escape first, so raw HTML stays
    literal; links limited to `https:` and `mailto:`; no images or embeds
    unless asked for; the same CSP and zero browser JavaScript; correct in
    both RSS encoding layers; a small renderer in the repository rather than
    a new dependency, or else one pinned and audited package; unit tests for
    escaping and for every construct; D-4, `docs/content.md`,
    `docs/architecture.md` and README updated in the same change.

- [ ] **2.17 · Add `/sitemap.xml`.** Blocked on Q-4. Default: not before
  2.15.
  - If the owner approves: a server-rendered endpoint listing the static
    pages and the slugs in `app.public_posts`, read as the web role;
    canonical URLs from `APP_URL`; no-store; 503 with `Retry-After: 60`
    during an outage; a `Sitemap:` line in `robots.txt`; the path in
    `routes` in `bin/server.ts` and pinned in `tests/http.ts`.

- [ ] **2.18 · Release the Phase 2 work.** Owner gate, for each release.
  - Suggested batches: (a) 2.1 and 2.4–2.9, no visible change; (b)
    2.10–2.12, presentation; (c) 2.2, 2.3, 2.13 and 2.14, copy and
    metadata.
  - Done when: every finished code step above is live in a release whose
    record meets the [release record contents](#release-record-contents),
    and **Now** names the live commit.
  - Done so far: batches (a), (b) and the 2.2 and 2.3 part of (c) are live in
    `1a35f90` ([record](#phase-2-release-november-30-2026)).
  - Remaining: 2.13 and 2.14 when the owner approves them, then their release.

#### Checked and left alone

Recorded so a later session does not reopen them without new evidence.

- `StateDirectory=dunamismax` (`deploy/dunamismax.service:18`). The review
  called it unused. The application does not write there, but the line
  matches the unit template in the host contract (`StateDirectory=example`),
  and `/var/lib/dunamismax` exists and is empty. Keep it unless the contract
  drops it.
- Tailwind CSS 4. No Tailwind utility class is used in any `.svelte` file
  today; all styling comes from `src/styles/site.css`, and `source(none)` in
  `src/app.css` keeps unused utilities out of the served stylesheet. D-1
  keeps Tailwind, and AGENTS.md section 7 says to use utilities for new
  styling.

### Phase 3 · Services redesign (opened November 30, 2026)

The owner asked for the frontend, layout, look and copy to be redone after
the designs of rivermind-poker and vincentsawyer.org, and for the
site to centre on his résumé, his demos and his services, with the pricing in
D-10. He supplied his résumé during the session.

What was taken from the sites: RiverMind's token-driven
charcoal surfaces, single warm accent, system fonts and monospaced labels;
vincentsawyer.org's warm paper ground, large balanced headings, generous
spacing and soft card lift. This site keeps both schemes: charcoal in the
dark, warm paper in the light, one gold accent in each.

- [x] **3.1 · Redesign the stylesheet and layout.** `src/styles/site.css`
  rewritten (D-3 amendment); header with a call to action; footer; icon,
  theme colors and manifest colors; `Icon` and `CallToAction` components.
  - Done when: every page renders in the new look at 320, 375, 768 and 1440 px
    in light and dark with no horizontal overflow and no `<script>`; skip
    link, `aria-current`, one `h1` per page and the CSP are intact.
  - Evidence: not committed. Headless Chromium over the dev server: 56 views
    (7 pages × 4 widths × 2 schemes) with no overflow, no script and one `h1`
    each, plus a read of the screenshots. Gates as in the handoff entry.
- [x] **3.2 · Services page and the offer.** New prerendered `/services`
  (website package, custom projects, self-hosting and IT, questions as native
  `<details>`); the path added to `routes` in `bin/server.ts`; Home rebuilt
  around the offer; Contact rebuilt around starting a project; prices only
  from `src/lib/services.ts`; site description, manifest and feed description
  updated.
  - Done when: the three figures appear only through `src/lib/services.ts`;
    `tests/http.ts` pins the Services heading, the offer on Home and Services,
    the cache policy and the description; the unit tests pin the figures.
  - Evidence: not committed. Tests updated and passing; see the handoff entry.
- [x] **3.3 · About as a résumé.** Work history from the owner's résumé in
  `src/lib/resume.ts` (five roles), above the existing reviewed sections;
  dated evidence note in `docs/portfolio.md`.
  - Done when: About shows the five roles and tests pin them. (The first
    criterion also kept the résumé's contact details off the site; D-11
    replaced that the same day.)
  - Evidence: not committed. Tests updated and passing.
- [ ] **3.4 · Owner review of the copy.** Owner. The copy states only what
  the owner said. The owner authorized the release on 2026-11-30 with these
  still open, and answered the fourth (D-11: publish them). Confirm or correct:
  - Services says a hosted site gets HTTPS on its own domain, monitoring and
    nightly encrypted backups, as the owner's own sites do. Is that what
    customer sites get?
  - What happens to the domain name after the first year (who pays the
    renewal, who owns the name) is not stated anywhere. Should it be?
  - Whether estimates are free, how long a build takes, and how many pages
    $100 covers are not stated. Should any be?
  - The résumé's location (and the drone business under "Additional") are
    left out. Should either be on the site?
  - The résumé's project list and skills table are older than the reviewed
    portfolio and were not used. Is the résumé itself due an update?
- [x] **3.6 · The résumé.** A new two-page résumé written from the owner's
  previous one, the portfolio evidence and the three repositories he named
  (`imagingservices_work`, `xrayservice`, `imagingservices`). Source
  `resume/resume.html`; `resume/build.sh` prints it to `static/resume.pdf`
  and checks the result; served at `/resume.pdf` (in `routes` and
  `cachePolicy`), linked from About with a download button; About's IT
  Director entry and Home's experience line follow it.
  - Done when: the PDF is two pages, tagged, with every font embedded and its
    text extractable in section order; `/resume.pdf` answers 200 as
    `application/pdf` with the five-minute cache policy; tests pin all of it;
    every line is the owner's statement or recorded in `docs/portfolio.md`.
  - Evidence: `bash resume/build.sh` (2 pages, tagged, six sections in order);
    tests updated; evidence note in `docs/portfolio.md`.
- [x] **3.7 · Missing projects.** Owner asked for every project in his
  GitHub folder to be on the site. Added Redemption Paid in Full,
  go-web-server and Imaging Services office automation (and a now-retired voice project);
  Redemption joins Home's six featured cards; Home
  says eight public websites.
  - Done when: each card is backed by a dated note in `docs/portfolio.md`
    from its repository, its public response and the host; counts and names
    are pinned in `tests/http.ts`.
  - Evidence: the November 30 additions note in `docs/portfolio.md`.
- [x] **3.5 · Commit, push and release.** Owner gates, each on its own
  (AGENTS.md section 2). The rehearsal covers the new paths. Authorized by the
  owner on 2026-11-30 ("commit and push and deploy the live site").
  - Done when: a release record meets the
    [release record contents](#release-record-contents) and **Now** names the
    live commit.

### Release record contents

Every release record lists, each on its own evidence: source commit and both
remote tips; `deploy/build.sh` results (gates and `rehearsal.log` counts);
pre-release backup (D-9) where taken; the deploy's time, pre-migration dump,
schema step, journal count and privilege report; candidate port, `/healthz`
and HTTP checks; production `/healthz`, HTTP checks and the `web-live` line;
independent checks (unit state, user, Node binary, loopback listeners, failed
units, clean unit journal, public HTTPS, CSP, no `<script>`, www redirect,
sibling sites 200); post-release backup and `applications-verify` where run.

From M.5 on the build keeps `rehearsal.log` in its work directory and the
deploy prints everything else (and logs `web-deploy` to the journal). Nothing
else is saved: copy the output into the record as you run it.

## Phase overview

- [x] **PHP → Astro/PostgreSQL** (October 22, 2026, `c93aaec`). Historical;
  [docs/migration.md](docs/migration.md).
- [x] **Phase 0 · Drizzle on the existing PostgreSQL** (November 2, 2026,
  `e1c292c`). The Astro direction is superseded; the Drizzle adoption is live.
- [x] **Phase 1 · SvelteKit stack migration** (November 20, 2026, `064bca5`).
- [x] **Portfolio refresh** (November 20, 2026, `4fbdc4f`). Fifteen cards in
  five groups.
- Maintenance (**M.n** steps above).
- [ ] **Phase 2 · Review follow-up** (opened November 30, 2026). Steps
  2.1–2.18 [above](#phase-2--review-follow-up-opened-november-30-2026);
  2.1–2.12 live at `1a35f90` since November 30, 2026.
- [ ] **Phase 3 · Services redesign** (opened November 30, 2026). Steps
  3.1–3.7 [above](#phase-3--services-redesign-opened-november-30-2026);
  live at `11ef657` since November 30, 2026, with 3.4's questions open.

## Gates

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run db:check
pnpm run test
APP_ENV=production pnpm run build
bash deploy/rehearse.sh
for f in deploy/*.sh; do bash -n "$f"; done
shellcheck -x deploy/*.sh
git diff --check
```

`make verify` runs all of them after `pnpm install --frozen-lockfile` (on the VM, run each through `node-26`). On macOS set `PGBIN` to the installed PostgreSQL bin directory and `LC_ALL` to
a valid locale (for example `en_US.UTF-8`) for the rehearsal. Unit tests cover
escaping, Unicode, dates, credentials and RSS. The PostgreSQL suite covers
schema reapplication and adoption, real role restrictions, SQL binding,
draft/future visibility, scheduling without builds, the transactional CLI
lifecycle and failed input or config. HTTP checks cover page content and
project counts, landmarks, metadata, methods, HEAD, private paths, pagination,
RSS limits, and outage and recovery against the compiled server. Browser review
covers 320, 375, 768 and 1440 px in light and dark. The HTTP checks also pin
the security headers and cache policy of every response class. CI runs the
same gates plus `pnpm audit --audit-level=moderate`.

Local checks never prove a deployment. Production evidence goes in a dated
release record below.

## Handoff log

Newest first; keep eight. Date, step IDs, what changed, checks actually run,
next action.

**2026-12-23 · M.12: Day by Word removed.** The owner retired the project and
asked for it to be removed from the server, the App Store and the portfolio.
Removed its card, its mentions and its résumé entry; this site's own card is
back in Home's featured six, and Services now links its iPhone and iPad
example to vincentsawyer.org. Gates passed; committed `4d72914`, pushed to
both remotes and released (record below). Next action: none for M.12.

**2026-12-15 · M.11: vincentsawyer.org highlighted (D-12).** Owner asked to add
his father's site to the portfolio, the profile README and anywhere else it
belongs, linking only to the public site because the repository is private.
Recorded the exception as D-12. Verified the live site (200, `/healthz` at
`abf6f2a`, `vincentsawyer-web` active on 4330), the App Store listing (200) and
the repository's visibility (private); evidence in `docs/portfolio.md`. Added
the card to `group-apps` and to Home's featured six in place of this site's own
card, the About mention, the Work and Home wording, the meta description and
the résumé's Selected Projects (PDF rebuilt, two pages); the host count is
unchanged (vincentsawyer.org was already one of the nine). M.10 was released by
another session at 00:39 UTC on 2026-12-16 (`web-deploy` journal); its record
is that session's. `make verify` and the browser review passed; committed
`85e6046`, pushed to both remotes and released at 00:50 UTC (record below).
Next action: none for M.11; the Next step above stands.

**2026-12-15 · M.10: Apologetics added.** Owner asked to add apologetics.page
to the site and profile, commit, push and deploy. Verified the public repo,
the live site (`/healthz` at `61676ec`), its unit and the host's public site
count (nine without `noindex`, one preview); recorded in `docs/portfolio.md`.
Added the card to `group-apps` (not featured on Home), the About mention, the
nine-site count on Home and in the résumé (PDF rebuilt), and the HTTP pins.
`make verify` and the browser review passed. Released `62403dd` → `d2de091`
after a fresh backup and restore verification
([record](#apologetics-portfolio-release-december-16-2026-utc)).

**2026-12-12 · M.9 finished and released: `132021d` → `62403dd`.** Owner
asked to finish the redesign left uncommitted, commit, push and redeploy.
Reviewed the diff (stacked mark and favicon, Home stack diagram, page plates,
single-path icons, restyled sheet and résumé, new HTTP pins); nothing was left
unfinished. Rebuilt `/resume.pdf` through `resume/build.sh`. `make verify`
passed (rehearsal 341 / 333 / 341) and the 4-width × 2-scheme browser review
passed. Built on the VM, fresh site backup plus `restore check` and
`postgres-verify`, deployed under the lock, verified live, post-release backup
([record](#visual-redesign-release-december-12-2026-utc)). Next action: the owner questions in **Now**.

**2026-12-11 · M.8 built and released: `9cfa005` → `132021d`.** Owner asked for
a full review of the site and live projects, to showcase only public GitHub
repositories, to highlight OwnRMM as a primary project alongside his other newer
public project (Rust From The Ground Up), and to raise custom website pricing
from $100 to $250 with $10/month for hosting and a domain name. Audited all nine
public GitHub repos (`gh repo list dunamismax --visibility public`), local
checkouts, public HTTPS responses and `ubuntu-vm` services. Updated
`src/lib/services.ts` (`build: 250`, `hosting: 10`, `domainLimit: 15`; D-10
amended), `src/lib/projects.ts` (eight public projects in four groups, OwnRMM
first with `highlight: true` in `group-systems`, Rust From The Ground Up added,
RiverMind Poker refreshed, zero private/retired projects), `src/styles/site.css`
(single-project flagship groups span full width cleanly on desktop), Home/Services/Work/About/Blog
copy and metadata (removing stale standalone-solver leftovers and updating the
host count to eight public websites and one preview), `resume/resume.html` →
`static/resume.pdf` (2 pages, tagged, SHA-256 `ffd96536…`), `docs/portfolio.md`,
`docs/content.md`, `README.md`, `tests/unit.test.ts` and `tests/http.ts`. Checks
run: `make verify` (check 0/0, db:check, 13 unit tests, build, rehearsal 254 /
246 / 254 HTTP, shell checks, `git diff --check`) and headless Chrome review of
48 views (6 pages × 320/375/768/1440 px × light/dark, 0 failures) with visual
screenshot inspection. Committed as `132021d`, pushed to GitHub and Codeberg,
built on `ubuntu-vm`, verified pre-release backups/restores, and deployed
`9cfa005` → `132021d` at 20:32 UTC (record below). Next action: owner answers
to 3.4 or first blog posts (2.15).

**2026-12-04 · Portfolio cut to public-source projects; released `8bc02b2` → `6a5806b`.**
The owner asked that the site list only his public repositories and that
immature wording go. Removed the private-source cards (vincentsawyer.org,
Redemption Paid in Full, Imaging Services website, RustDesk
remote support, office automation, backups, DNS automation) from
`src/lib/projects.ts`, leaving ten cards in three groups; removed or repointed
every cross-link to them on About and Services; chose six new featured cards for
Home; made a few phrases plainer on Services, Contact and the empty Blog page.
`tests/http.ts` now pins ten cards and refuses the removed names. With the
owner's approval the résumé's Selected Projects dropped vincentsawyer.org
and redemptionpaidinfull.org, and `static/resume.pdf` was
rebuilt (`bash resume/build.sh`: two pages, tagged). The work history, the
résumé's experience section and the prose about what the owner operates are
unchanged.
Checks run: `make verify` (check, db:check, 13 unit tests, production build,
rehearsal 247 / 239 / 247 HTTP, shell checks, `git diff --check`) and a browser
review at 320, 768 and 1440 px in both color schemes with no overflow. Not
committed, pushed or deployed at that point. The owner then said to commit, push
and deploy: committed as `6a5806b`, pushed to both remotes, and released
`8bc02b2` → `6a5806b` at 14:49 UTC (record below). Next action: the owner's
answers to 3.4.

**2026-11-30 · Phase 3 released: `1a35f90` → `11ef657`.** Owner-authorized.
`deploy/build.sh` on the VM passed (rehearsal 245 / 237 / 245 HTTP).
`bin/backup --push` uploaded a fresh off-site snapshot (`10e885dc`) but
twice refused to publish: its applications drill failed on a retired site's voice
probe, added to `ubuntu-vm-backup` by another session at 18:14 UTC; this
site's database and release recovered and answered 200 in both runs. The
checks AGENTS.md section 9 names were then run on their own against that
snapshot and passed (`restore check`, `restore postgres-verify`: 18
databases), and the release went ahead on that evidence; nothing in
`ubuntu-vm-backup` was changed. `deploy/deploy.sh`: 236 HTTP checks on the
candidate, the live port and public HTTPS. Independent host and public checks
are in the record. The record was committed in two parts (`f7799ed`, then
this one) because the script writing it stopped early. Next action: the
owner's answers to 3.4, and that voice drill failure, which blocked every
host snapshot until its owning repository fixed it.

**2026-11-30 · 3.6 and 3.7 built; Phase 3 committed for release.** The owner
asked for a new résumé as a PDF, for it to be downloadable from the site, for
every project in his GitHub folder to be on the site, and for the work to be
committed, pushed and deployed; he said his personal details may be published
(D-11). Résumé written (`resume/resume.html`, `resume/build.sh`,
`static/resume.pdf` at `/resume.pdf`), four cards added (seventeen), Home
corrected to eight public websites, tests and docs in step, evidence in
`docs/portfolio.md`. Checks run on the Mac: `make verify` (check 0/0,
db:check, 13 unit tests, build, rehearsal 245 / 237 / 245 HTTP, `bash -n`,
shellcheck, `git diff --check`), `shellcheck resume/build.sh`, the résumé
build's own checks (two pages, tagged, fonts embedded, sections in order),
headless Chromium on the built server (56 views, no overflow, no script, one
`h1`), and public HTTPS checks of twelve sites. Not checked: whether browsers
show the PDF inline under the site's CSP (the About button downloads it
either way). Next action: release (3.5) and its record.

## Release history

Dated records, newest first. They are evidence as written at the time and are
not rewritten; later sections supersede earlier directions where they say so.

## Portfolio retirement (December 26, 2026 UTC)

The owner approved the shared cleanup and release. M.13 shipped at
`c8a64d1c103749a8132d27910eeb0c5db6bbe1ef`. Apologetics fills the open
featured slot. Both the Mac and Ubuntu passed 345 populated, 337 outage and
345 recovered HTTP checks. The résumé is a tagged, two-page PDF.

The site backup passed an isolated restore. Host snapshot `a911993` passed
isolated recovery of ten databases and twelve artifacts, and both mirrors
verified it. The locked deployment wrote a 21,568-byte pre-migration dump,
verified the roles and passed 336 HTTP checks each on the candidate,
loopback and public origins. After the final check printed success, the
test client kept an idle socket open. Closing only that client socket let
the script finish the www redirect check and exit successfully. The public
health response and running process showed the expected release. The live
PDF matched the committed file byte for byte.

## Day by Word removed (December 23, 2026 UTC)

Owner-authorized in the conversation. Step M.12 (`4d72914`): no page or résumé
line names the retired project. Prices and other project claims unchanged.

- **Source:** `4d729147fe1dd555bf2569e82f4d5797f9fe1443`; GitHub and Codeberg tips both verified via
  `git ls-remote`.
- **Build:** `deploy/build.sh` on `ubuntu-vm` as `sawyer`, exit 0; rehearsal
  347 / 339 / 347 HTTP checks (populated, outage, recovered).
- **Pre-release backup (D-9):** a full `ubuntu-vm-backup` run, success, with
  its own restore verification: 13 application archives and 12 databases.
  Snapshot commit `a9fe73a`.
- **Deploy:** `deploy.sh` under `with-deploy-lock` staged the release, wrote
  the pre-migration dump (21,568 bytes), applied no migration, and passed 338
  HTTP checks on the candidate, on `127.0.0.1:4311` and on
  https://dunamismax.com. The last test process then never exited (one idle
  keep-alive connection), so it was stopped after four minutes and
  `deploy.sh` ended in step "record" without its final `www` check.
- **Independent checks:** from outside, the same 338 HTTP checks passed and
  `www.dunamismax.com/path?query=1` redirects with path and query kept.
  `web-live` reports `4d72914` current, `/healthz` reports the revision with
  `database: ok`, and the live `/resume.pdf` matches the committed file.

## vincentsawyer.org highlight release (December 16, 2026 UTC)

Owner-authorized in the conversation ("get this project … added to my profile
readme and to my dunamismax.com website … and then commit and push and deploy").
Step M.11 (`85e6046`, D-12): the vincentsawyer.org card in Apps & websites and
on Home, the About mention, the Work and Home wording, the meta description and
the résumé line (PDF rebuilt). Prices and other project claims unchanged.

- **Source:** `85e60463fc6664c9e41a0d7468db7e2ec6052f5f`, pushed with `git push origin main`; GitHub and Codeberg
  tips both verified via `git ls-remote` at `85e60463fc6664c9e41a0d7468db7e2ec6052f5f`.
- **Previous release:** the host was serving `d2de091` (M.10, released by
  another session at 00:39 UTC; its record is that session's).
- **Build:** `deploy/build.sh` on `ubuntu-vm` as `sawyer`, exit 0: check,
  `db:check`, unit tests, production build, PostgreSQL 18 rehearsal
  347 / 339 / 347 HTTP checks (populated, outage, recovered), shell checks;
  printed `Built 85e60463fc6664c9e41a0d7468db7e2ec6052f5f`.
- **Pre-release backup and restore verification (D-9):** ran
  `dunamismax-backup.service` fresh at 00:48 UTC (result success, archive
  `/var/backups/dunamismax/pg-dunamismax-20261216T004834Z.tar.gz`), plus
  `ubuntu-vm-backup/bin/restore check` (exit 0; off-site snapshot `0304f3ce`,
  35 files matched the manifest) and `bin/restore postgres-verify` (exit 0;
  PASS: 11 databases, isolated Unix socket, no TCP listener).
- **Deploy:** `with-deploy-lock bash .../src/deploy/deploy.sh 85e60463fc6664c9e41a0d7468db7e2ec6052f5f` as `root`,
  exit 0. Staged `/srv/www/dunamismax.com/releases/85e60463fc6664c9e41a0d7468db7e2ec6052f5f`; pre-migration dump
  `/var/backups/dunamismax.com/pre-migrate-85e60463fc6664c9e41a0d7468db7e2ec6052f5f.dump` (21,568 bytes); schema
  step
  `{"operation":"schema","adopted":false,"migrations":1,"available":1,"rows":0,"sha256":"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"}`;
  "Production roles verified: public-view-only web; independent bounded
  publisher; private migration journal."
- **Candidate, production and public:** 338 HTTP checks (empty) passed three
  times: on the candidate, on `127.0.0.1:4311` and against
  https://dunamismax.com. `web-live`:
  `dunamismax.service /opt/node-v26.13.1-linux-x64/bin/node /srv/www/dunamismax.com/releases/85e60463fc6664c9e41a0d7468db7e2ec6052f5f 85e60463fc6664c9e41a0d7468db7e2ec6052f5f current`.
  Journal: `web-deploy: dunamismax.com 85e60463fc6664c9e41a0d7468db7e2ec6052f5f live` at 00:50:20 UTC.
- **Independent checks after the deploy:** `current` → `85e6046…`;
  `dunamismax`, `caddy` and `postgresql@18-main` active; nothing left
  listening in 4400–4499. From outside the server: `/healthz` reports `85e60463fc6664c9e41a0d7468db7e2ec6052f5f`
  with `database: ok`; `/`, `/projects`, `/about` and `/resume.pdf` answer
  200; `/projects` and Home serve `id="vincent-sawyer"` with the App Store
  link and no link to the private source; `/resume.pdf` SHA-256
  (`721abb5257bcf2cf3fa438031119a32e64614511f78450fbb3db463f85f03d47`) matches
  the committed file; `www.dunamismax.com/projects` answers 301 to
  `https://dunamismax.com/projects`.
- **Post-release site backup:** `dunamismax-backup.service` succeeded at
  00:55 UTC (`/var/backups/dunamismax/pg-dunamismax-20261216T005528Z.tar.gz`).

## Apologetics portfolio release (December 16, 2026 UTC)

Owner-authorized in the conversation ("commit and push and deploy whatever
needs to be deployed on my ubuntu server"). Step M.10 (`d2de091`): the
Apologetics card in Apps & websites, the About mention, and the host count of
nine public websites and one preview on Home and in `/resume.pdf`.

- **Source:** `d2de091451dc14454c543be7a61401422fb3f28c`, pushed with `git push origin main`; GitHub and Codeberg
  tips both verified via `git ls-remote` at `d2de091451dc14454c543be7a61401422fb3f28c`.
- **Previous release:** the host was serving `62403dd` (`current`).
- **Build:** `deploy/build.sh` on `ubuntu-vm` as `sawyer`, exit 0: check,
  `db:check`, unit tests, production build, PostgreSQL 18 rehearsal
  344 / 336 / 344 HTTP checks (populated, outage, recovered), shell checks;
  printed `Built d2de091451dc14454c543be7a61401422fb3f28c`.
- **Pre-release backup and restore verification (D-9):** ran
  `dunamismax-backup.service` fresh at 00:37 UTC (result success, verified
  archive `/var/backups/dunamismax/pg-dunamismax-20261216T003750Z.tar.gz`),
  plus `ubuntu-vm-backup/bin/restore check` (exit 0; 65 secret files
  decrypted, 0 failures; off-site snapshot `0304f3ce`, 35 files matched the
  manifest) and `ubuntu-vm-backup/bin/restore postgres-verify` (exit 0; PASS:
  11 databases, isolated Unix socket, no TCP listener).
- **Deploy:** `with-deploy-lock bash .../src/deploy/deploy.sh d2de091…` as
  `root`, exit 0 (00:39:17–00:44:38 UTC). Pre-migration dump
  `/var/backups/dunamismax.com/pre-migrate-d2de091451dc14454c543be7a61401422fb3f28c.dump` (21,568 bytes, mode
  0600); schema step
  `{"operation":"schema","adopted":false,"migrations":1,"available":1,"rows":0,"sha256":"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"}`;
  "Production roles verified: public-view-only web; independent bounded
  publisher; private migration journal."
- **Candidate, production and public:** 335 HTTP checks (empty) passed three
  times. `web-live`:
  `dunamismax.service /opt/node-v26.13.1-linux-x64/bin/node /srv/www/dunamismax.com/releases/d2de091451dc14454c543be7a61401422fb3f28c d2de091451dc14454c543be7a61401422fb3f28c current`.
  Journal: `web-deploy: dunamismax.com d2de091451dc14454c543be7a61401422fb3f28c live` at 00:39:37 UTC.
- **Independent checks after the deploy:** `current` → `d2de091…`;
  `dunamismax`, `caddy` and `postgresql@18-main` active; unit started at
  00:39:29 UTC, listening on `127.0.0.1:4311` only (nothing left in
  4400–4499); `dunamismax-posts list` returned `[]`. From outside the server:
  `/healthz` reports `d2de091451dc14454c543be7a61401422fb3f28c` with `database: ok`; `/`, `/projects`,
  `/about`, `/services`, `/contact`, `/blog`, `/feed.xml`, `/resume.pdf`,
  `/icon.svg` and `/css/site.css` answer 200;
  `www.dunamismax.com/projects?ref=check` answers 301 to
  `https://dunamismax.com/projects?ref=check`; served `/resume.pdf` SHA-256
  (`c7410288b42a73d49167655c54dc913419010c997c9e76d819487a395d542ce9`) matches the file at `d2de091`; Home
  serves `Nine public websites` with no `<script>`; `/projects` serves
  `id="apologetics"`, `https://apologetics.page` and the source link.
- **Post-release site backup:** `dunamismax-backup.service` succeeded at
  00:44:47 UTC (`/var/backups/dunamismax/pg-dunamismax-20261216T004447Z.tar.gz`,
  isolated `postgres-verify` PASS for `dunamismax`).

## Visual redesign release (December 12, 2026 UTC)

Owner-authorized in the conversation ("finish up the redesign and commit and
push and redeploy the live site"). Step M.9 (`62403dd`): stacked three-layer
mark in the header, footer and favicon, the Home browser/code/server diagram,
illustrated plates on the inner pages and 404/503, single-path icons (also on
project cards), the navy and warm paper stylesheet, the website package moved
below the service cards on Home, and the restyled `/resume.pdf` (text
unchanged). Copy, prices, links and project claims unchanged.

- **Source:** `62403dd2af378664cf4c08831800d7bf27af1aa0`, pushed with `git push origin main`; GitHub and Codeberg
  tips both verified via `git ls-remote` at `62403dd2af378664cf4c08831800d7bf27af1aa0`.
- **Previous release:** the host was serving `132021d` (`current`).
- **Build:** `deploy/build.sh` on `ubuntu-vm` as `sawyer`, exit 0: check,
  `db:check`, unit tests, production build, PostgreSQL 18 rehearsal
  341 / 333 / 341 HTTP checks (populated, outage, recovered), shell checks;
  printed `Built 62403dd2af378664cf4c08831800d7bf27af1aa0`.
- **Pre-release backup and restore verification (D-9):** ran
  `dunamismax-backup.service` fresh at 00:34 UTC (result success, verified
  archive `/var/backups/dunamismax/pg-dunamismax-20261212T003422Z.tar.gz`),
  plus `ubuntu-vm-backup/bin/restore check` (exit 0; 62 secret files
  decrypted, 0 failures; off-site snapshot `82d6171e`, 32 files matched the
  manifest) and `ubuntu-vm-backup/bin/restore postgres-verify` (exit 0; PASS:
  10 databases, isolated Unix socket, no TCP listener).
- **Deploy:** `with-deploy-lock bash .../src/deploy/deploy.sh 62403dd…` as
  `root`, exit 0 (00:35:35–00:40:54 UTC). Staged
  `/srv/www/dunamismax.com/releases/62403dd2af378664cf4c08831800d7bf27af1aa0`; pre-migration dump
  `/var/backups/dunamismax.com/pre-migrate-62403dd2af378664cf4c08831800d7bf27af1aa0.dump` (21,568 bytes, mode
  0600, no `.tmp`); schema step
  `{"operation":"schema","adopted":false,"migrations":1,"available":1,"rows":0,"sha256":"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"}`;
  "Production roles verified: public-view-only web; independent bounded
  publisher; private migration journal."
- **Candidate, production and public:** 332 HTTP checks (empty) passed three
  times: on the candidate, on `127.0.0.1:4311` and against
  https://dunamismax.com. `web-live`:
  `dunamismax.service /opt/node-v26.13.1-linux-x64/bin/node /srv/www/dunamismax.com/releases/62403dd2af378664cf4c08831800d7bf27af1aa0 62403dd2af378664cf4c08831800d7bf27af1aa0 current`.
  Journal: `web-deploy: dunamismax.com 62403dd2af378664cf4c08831800d7bf27af1aa0 live` at 00:35:53 UTC.
- **Independent checks after the deploy:** `current` → `62403dd…`;
  `dunamismax`, `caddy` and `postgresql@18-main` all active; unit started at
  00:35:46 UTC, listening on `127.0.0.1:4311` only (nothing left in
  4400–4499); `dunamismax-posts list` returned `[]`. From outside the server:
  `/healthz` reports `62403dd2af378664cf4c08831800d7bf27af1aa0` with `database: ok`; `/`, `/services`,
  `/projects`, `/about`, `/contact`, `/blog`, `/feed.xml`, `/robots.txt`,
  `/manifest.webmanifest`, `/resume.pdf`, `/icon.svg` and `/css/site.css` all
  answer 200; `www.dunamismax.com/projects?ref=check` answers 301 to
  `https://dunamismax.com/projects?ref=check`; `/resume.pdf` SHA-256
  (`415666a41156963700e5777aac2e06ac12c7091b96d6464ea2b39f68c3fa0032`) and
  `/icon.svg` match the committed files; CSP, `Cache-Control: no-store`,
  `Referrer-Policy` and `X-Content-Type-Options` verified; Home serves the
  stack diagram, the brand mark, `$250`, `$10 a month` and `Eight public
  websites` with no `<script>`; About serves its page plate.
- **Post-release site backup:** `dunamismax-backup.service` succeeded at
  00:41:06 UTC (`/var/backups/dunamismax/pg-dunamismax-20261212T004106Z.tar.gz`,
  isolated `postgres-verify` PASS for `dunamismax`).

## OwnRMM highlight, Rust From The Ground Up, and $250 pricing release (December 11, 2026)

Owner-authorized in the conversation ("commit and push and redeploy (ssh
root@ubuntu-vm)"). Step M.8 (`132021d`): all eight showcaseable public GitHub
projects in four groups (OwnRMM first with `highlight: true`, Rust From The
Ground Up added, RiverMind Poker refreshed, zero private or retired projects),
single-project flagship groups spanning cleanly on desktop, custom website build
price raised from $100 to $250 with $10/month for hosting and domain name
(D-10), refreshed Home/Services/Work/About/Blog copy and metadata, and rebuilt
`/resume.pdf`.

- **Source:** `132021d88cd899335a1f4356ef323f0c033ad254`, pushed with
  `git push origin main`; GitHub and Codeberg tips both verified via
  `git ls-remote` at `132021d88cd899335a1f4356ef323f0c033ad254`.
- **Previous release:** the host was serving `9cfa005` (`current` and
  `web-live`), from the December 10 retirements (`dba3621`..`9cfa005`).
- **Build:** `deploy/build.sh` on `ubuntu-vm` as `sawyer`, exit 0: check
  (0 errors, 0 warnings), `db:check`, 13 unit tests, production build,
  PostgreSQL 18 rehearsal 254 / 246 / 254 HTTP checks (populated, outage,
  recovered), shell checks.
- **Pre-release backup and restore verification (D-9):** ran
  `dunamismax-backup.service` fresh at 20:30:39 UTC (exit 0, verified archive
  `/var/backups/dunamismax/pg-dunamismax-20261211T203039Z.tar.gz`, isolated
  `postgres-verify` PASS for `dunamismax`), plus `ubuntu-vm-backup/bin/restore check`
  (62 secret files decrypted, 0 failures; off-site snapshot `82d6171e` from
  committed backup `82de3f0`, 32 files matched manifest) and
  `ubuntu-vm-backup/bin/restore postgres-verify` (PASS: 10 databases including
  `dunamismax`, isolated Unix socket, owner/digest/constraints/ACL/table reads
  passed). Note: the full `ubuntu-vm-backup.service` run earlier today (15:28
  UTC) committed and mirrored `82de3f0` to GitHub and Codeberg, then exited 1
  solely on uncovered sibling sites (`0xvane.dev` and `rustfromthegroundup.com`);
  sibling inventories were not modified here.
- **Deploy:** `with-deploy-lock bash .../src/deploy/deploy.sh 132021d…` as
  `root`, completed exit 0 (5m19s). Staged
  `/srv/www/dunamismax.com/releases/132021d88cd899335a1f4356ef323f0c033ad254`;
  pre-migration dump
  `/var/backups/dunamismax.com/pre-migrate-132021d88cd899335a1f4356ef323f0c033ad254.dump`
  (21,568 bytes, mode 0600, no `.tmp`); schema step
  `{"operation":"schema","adopted":false,"migrations":1,"available":1,"rows":0,"sha256":"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"}`;
  "Production roles verified: public-view-only web; independent bounded
  publisher; private migration journal."
- **Candidate, production and public:** 245 HTTP checks (empty) passed three
  times: on the candidate, on `127.0.0.1:4311` and against
  https://dunamismax.com; `www` 301 redirect check passed. `web-live`:
  `dunamismax.service /opt/node-v26.13.1-linux-x64/bin/node /srv/www/dunamismax.com/releases/132021d88cd899335a1f4356ef323f0c033ad254 132021d88cd899335a1f4356ef323f0c033ad254 current`.
  Journal: `web-deploy: dunamismax.com 132021d88cd899335a1f4356ef323f0c033ad254 live`
  at 20:32:14 UTC.
- **Independent checks after the deploy:** `current` → `132021d…`; `dunamismax`,
  `caddy` and `postgresql@18-main` all active; unit restarted cleanly at
  20:32:06 UTC and listening on `127.0.0.1:4311` only (no listener left in
  4400–4499); `dunamismax-posts list` returned `[]`. From outside the server:
  `/healthz` reports `132021d88cd899335a1f4356ef323f0c033ad254` with
  `database: ok`; `/`, `/services`, `/projects`, `/about`, `/contact`, `/blog`,
  `/feed.xml`, `/robots.txt`, `/manifest.webmanifest` and `/resume.pdf` all
  answer 200; `www.dunamismax.com/projects?ref=check` answers 301 to
  `https://dunamismax.com/projects?ref=check`; `/resume.pdf` SHA-256
  (`ffd965368fe530e6a522bb6994434505544cf32cbbc0063ea8c3c87d859a0f06`) matches
  `static/resume.pdf` byte for byte; CSP, `Cache-Control: no-store`,
  `Referrer-Policy` and `X-Content-Type-Options` verified; `$250`, `$10 a month`,
  `Eight public websites`, `OwnRMM` (`project-card--featured`), `ownrmm.com`,
  `Rust From The Ground Up` and `rustfromthegroundup.com` verified live.
- **Post-release site backup:** `dunamismax-backup.service` succeeded at
  20:37:33 UTC (`/var/backups/dunamismax/pg-dunamismax-20261211T203733Z.tar.gz`,
  isolated `postgres-verify` PASS for `dunamismax`).

## Public-source-only portfolio release (December 4, 2026)

Owner-authorized in the conversation ("commit and push and deploy all now").
Ten portfolio cards in three groups, the résumé's Selected Projects without the
three private sites, `/resume.pdf` rebuilt, and plainer wording on Services,
Contact and the empty Blog page (`6a5806b`).

- **Source:** `6a5806b3ef39fe559bd3e68c770e45f746571905`, pushed with
  `git push origin main`; GitHub and Codeberg tips both read back as `6a5806b`.
- **Previous release:** the host was serving `8bc02b2` (`current` and
  `/healthz`), started about 14:34 UTC the same day by another session. That
  release has no record in this file; Now had still named `4867ca9`.
- **Build:** `deploy/build.sh` on the VM as sawyer, exit 0: check, db:check, 13
  unit tests, production build, rehearsal 247 / 239 / 247 HTTP checks
  (populated, outage, recovered), shell checks.
- **Pre-release backup (D-9):** not run by this session. `ubuntu-vm-backup.service`
  had finished at 14:42:14 UTC, seven minutes before the cutover, with result
  success: restic snapshot `c8eb57d9` taken 14:38:57 UTC, `applications-verify`
  PASS for 13 artifacts (dunamismax.com `8bc02b2` recovered and answered 200),
  `postgres-verify` PASS for 20 databases, "restore verification: passed",
  snapshot commit `699ed4a` verified on GitHub and Codeberg. Read from the
  unit's journal and `inventory/offsite.tsv`; the release went ahead on that
  evidence.
- **Deploy:** `with-deploy-lock bash .../src/deploy/deploy.sh 6a5806b…` as root,
  14:49:13 to 14:54:32 UTC, exit 0. Staged the release; pre-migration dump
  `/var/backups/dunamismax.com/pre-migrate-6a5806b3ef39fe559bd3e68c770e45f746571905.dump`
  (21,568 bytes); schema step `{"operation":"schema","adopted":false,"migrations":1,"available":1,"rows":0}`;
  "Production roles verified: public-view-only web; independent bounded
  publisher; private migration journal."
- **Candidate, production and public:** 238 HTTP checks (empty) passed three
  times: on the candidate, on `127.0.0.1:4311` and against
  https://dunamismax.com. The deploy does not print the candidate port.
  `web-live`: `dunamismax.service /opt/node-v26.13.1-linux-x64/bin/node
  /srv/www/dunamismax.com/releases/6a5806b… 6a5806b… current`. Journal:
  `web-deploy: dunamismax.com 6a5806b… live`.
- **Independent checks after the deploy:** `dunamismax`, `caddy` and
  `postgresql@18-main` active; unit started 14:49:24 UTC as `dunamismax-web`;
  only `127.0.0.1:4311` listening, no listener left in 4400–4499 and no
  candidate unit file; no failed units; unit journal shows only stop, start and
  "listening". Public `/healthz` reports `6a5806b…` with `database: ok`.
  `/projects` serves ten cards and none of the removed names; Home serves the
  six featured cards; `/resume.pdf` is byte-identical to `static/resume.pdf`
  (two pages, tagged, none of the three removed names in its text); the CSP and
  other security headers are present; no `<script>`; `www` answers 301 to the
  apex; `/`, `/services`, `/about`, `/projects`, `/contact`, `/blog` and
  `/feed.xml` answer 200. Ten sibling sites answered 200.
- **Not run:** a post-release host backup. The next daily run picks up the new
  release.

## Phase 3 release (November 30, 2026)

Phase 3 steps 3.1–3.3, 3.6 and 3.7 (`11ef657`): the redesigned stylesheet and
pages, `/services`, About as a résumé, `/resume.pdf`, four more portfolio
cards and the corrected site count. Two new public paths (`/services`,
`/resume.pdf`). No schema, unit or Caddy change.

- [x] Released to production (owner-authorized), November 30, 2026 at
  18:27:17 UTC: `1a35f90` → `11ef657`.
  - Source: `11ef657bbfb335165f557822fd7ccbeae476ca15` pushed to GitHub and
    Codeberg (`ls-remote` shows it on both); VM checkout pulled clean to it.
  - Build (`deploy/build.sh`, sawyer, outside the lock, Node 26.13.1 and pnpm
    12.18.0): check, db:check, unit tests, production build and shell checks
    passed; `rehearsal.log`: PostgreSQL suite passed, 245 populated / 237
    outage / 245 recovered HTTP checks.
  - Pre-release backup (D-9), **not published**: `bin/backup --push` was run
    twice (18:12:55–18:17:49 and 18:18:38–18:23:57 UTC). Each run collected,
    restored every database in its drill (including `dunamismax`) and
    recovered dunamismax.com `1a35f90` answering 200; the second uploaded
    off-site snapshot `10e885dc` (45 files, 544 MiB). Both then stopped with
    "restore verification failed before publication": the applications drill
    failed with `OSError` probing a now-retired voice
    service, a probe committed to `ubuntu-vm-backup` as `62e8038` at 18:14:59
    UTC by another session. No snapshot commit was made, and that repository
    was left as the runs left it (generated files modified, nothing
    committed). The checks AGENTS.md section 9 names were then run on their
    own against `10e885dc`, 18:24:31–18:26:14 UTC: `bin/restore check` exit 0
    (89 secrets decrypted, 45 off-site files restored and matched the
    manifest) and `bin/restore postgres-verify` PASS (18 databases, isolated
    Unix socket). The release went ahead on that evidence. The last published
    host snapshot is `1bfb4ae` (13:53 UTC the same day).
  - Deploy (`with-deploy-lock bash …/deploy/deploy.sh 11ef657…`, started
    18:27:05 UTC; the command returned at 18:32:25): staged
    `releases/11ef657…`; pre-migration dump `pre-migrate-11ef657….dump`
    (21,568 bytes); schema step `adopted: false`, 1 migration of 1 available,
    0 rows; privilege report: production roles verified. Candidate: 236 HTTP
    checks (empty blog). Switch and restart at 18:27:17; 236 HTTP checks on
    the live port; `web-live`: `/opt/node-v26.13.1-linux-x64/bin/node`,
    `releases/11ef657…`, revision `11ef657…`, `current`. Caddy fragment
    unchanged, not applied. Public HTTPS: 236 HTTP checks; `web-deploy`
    journal line at 18:27:25.
  - Independent checks: `current` → `releases/11ef657…`; `dunamismax`,
    `caddy` and `postgresql@18-main` active; the main process runs as
    `dunamismax-web` on `/opt/node-26/bin/node`, listening only on
    127.0.0.1:4311, with no candidate unit or listener left; no failed units;
    the unit journal since the restart shows only the stop, start and
    listening lines. From outside: `/healthz` reports `11ef657` with
    `"database":"ok"`; Home, Services, About, Projects, Contact and Blog
    answer 200 and the 404 page 404, each with no `<script>`; Home says
    "eight public websites, three development previews"; Services carries its
    heading and prices; Projects has 17 cards; About has the download button;
    `/resume.pdf` answers 200 as `application/pdf` with the five-minute cache
    policy, 109,130 bytes, the same SHA-256 as `static/resume.pdf`; the CSP
    and no-store headers are unchanged; the www redirect answers 301 with
    path and query; ten sibling sites answer 200.
  - Post-release backup: not run at that time due to the voice drill
    failure in `ubuntu-vm-backup`.

## Phase 2 release (November 30, 2026)

Phase 2 steps 2.1–2.12 (`c8b25f8` and `1a35f90`): HTTP boundary and deploy
hardening, `validate` on new slugs, level nav labels, post headings, the
stylesheet tidy, corrected public copy and a footer without a year. No schema
or Caddy change.

- [x] Released to production (owner-authorized), November 30, 2026 at
  13:05:51 UTC: `a1be687` → `1a35f90`.
  - Source: `1a35f9063cae1c47a193f40c7396ebbeaa48302a` pushed to GitHub and
    Codeberg (`ls-remote` shows it on both); VM checkout pulled clean to it.
  - Build (`deploy/build.sh`, sawyer, outside the lock, Node 26.13.1 and pnpm
    12.18.0): check, db:check, unit tests, production build and shell checks
    passed; `rehearsal.log`: PostgreSQL suite passed, 212 populated / 204
    outage / 212 recovered HTTP checks.
  - Pre-release backup (D-9): `bin/backup --push` ran 13:00:17–13:05:30 UTC
    and committed snapshot `5c86320` in ubuntu-vm-backup; restore
    verification passed (`postgres-verify` restored every database, including
    `dunamismax`; `applications-verify` PASS, 12 artifacts, dunamismax.com
    `a1be687` answering 200 from the recovered copy); GitHub and Codeberg both
    verified `5c86320`. Another session's backup (snapshot `9ce7557`) ran
    just before and was left alone.
  - Deploy (`with-deploy-lock bash …/deploy/deploy.sh 1a35f90…`, 13:05:45–
    13:05:52 UTC): staged `releases/1a35f90…`; pre-migration dump
    `pre-migrate-1a35f90….dump` (21,568 bytes, final name, no `.tmp` left);
    schema step `adopted: false`, 1 migration of 1 available, 0 rows;
    privilege report: production roles verified. Candidate: 203 HTTP checks
    (empty blog). Switch and restart; 203 HTTP checks on the live port;
    `web-live`: `/opt/node-v26.13.1-linux-x64/bin/node`, `releases/1a35f90…`,
    revision `1a35f90…`, `current`. Caddy fragment unchanged, not applied.
    Public HTTPS: 203 HTTP checks; `web-deploy` journal line at 13:05:51.
  - Independent checks: `current` → `releases/1a35f90…`; `dunamismax`,
    `caddy` and `postgresql@18-main` active; the main process runs as
    `dunamismax-web` on `/opt/node-26/bin/node`, listening only on
    127.0.0.1:4311, with no candidate listener left; no failed units; the
    unit journal since the restart shows only the stop, start and listening
    lines. From outside: `/healthz` reports `1a35f90` with `"database":"ok"`;
    Home, About, Projects, Contact and Blog answer 200 and the 404 page 404,
    each with "© Stephen Sawyer.", no `<script>` and none of the stale
    phrases; the manifest and feed carry the new description; the CSP and
    no-store headers are unchanged; `/blog/` plus 181 characters answers 404;
    the www redirect answers 301 with path and query; nine sibling sites
    answer 200. On About at 1440 px all four nav labels share one text top
    (20.09 px) and the header is 58.27 px (66.66 px before).
  - Post-release backup: not run; the daily snapshot at about 07:30 UTC will
    include this release.

## Retired projects removed (November 27, 2026)

M.7. `src/lib/projects.ts`, Home, About and Projects copy, `tests/http.ts` and
docs: two cards removed, two featured places reassigned, 13 projects. No
route, schema, server or stylesheet change.

- [x] Released to production (owner-requested), November 27, 2026 at 00:35
  UTC: `1e324bc` → `a1be687`.
  - Source: `a1be687` pushed to GitHub and Codeberg (`ls-remote` shows
    `a1be687`); VM checkout clean at that commit.
  - Build (`deploy/build.sh`, sawyer, outside the lock, Node 26.13.1 and pnpm
    12.18.0): gates and production build passed; rehearsal: PostgreSQL suite
    passed, 195 populated / 192 outage / 195 recovered HTTP checks.
  - Pre-release backup (D-9): the host backup ran at 00:27–00:33 UTC and
    committed snapshot `f291970` in ubuntu-vm-backup after `postgres-verify`
    and `applications-verify` (13 artifacts) passed; GitHub and Codeberg both
    verified the snapshot. The deploy also took its pre-migration dump.
  - Deploy (`with-deploy-lock bash …/deploy/deploy.sh a1be687…`): staged
    `releases/a1be687…`; schema step `adopted: false`, 1 migration of 1
    available, 0 rows; privilege report: production roles verified.
    Candidate: 190 HTTP checks (empty blog). Switch, restart; 190 HTTP checks
    on the live port; `web-live`: `/opt/node-v26.13.1-linux-x64/bin/node`,
    `releases/a1be687…`, revision `a1be687…`, `current`. Public HTTPS: 190
    HTTP checks.
  - Independent checks, from outside the server: `/healthz` reports `a1be687`
    with `"database":"ok"`; `/projects` shows 13 cards and Home 6 featured,
    neither retired name appears on Home, Projects or About, no `<script>`;
    the www redirect answers 301; `dunamismax` active and no failed units.

## Portfolio corrections (November 21, 2026)

M.6. Card text in `src/lib/projects.ts` only: five cards, same fifteen
projects, same anchors. No markup, route, schema or stylesheet change.

- [x] Released to production (owner-requested), November 21, 2026 at 19:03
  UTC: `f2cb23c` → `1e324bc`.
  - Source: `1e324bc` pushed to GitHub and Codeberg (`git push` updated both;
    `ls-remote` shows `1e324bc`); VM checkout clean at that commit.
  - Build (`deploy/build.sh`, sawyer, outside the lock, Node 26.13.1 and pnpm
    12.18.0): svelte-check 0 errors and 0 warnings, db:check, 10 unit tests,
    production build, rehearsal (PostgreSQL suite passed; 197 populated / 194
    outage / 197 recovered HTTP checks), `bash -n`, shellcheck.
  - Pre-release backup (D-9): the host backup ran at 18:44–19:02 UTC and
    committed snapshot `14332af` in ubuntu-vm-backup after `postgres-verify`
    (18 databases) and `applications-verify` (18 artifacts) passed and
    `restore check` decrypted 154 files; GitHub has the snapshot, and its
    upload to the Codeberg mirror timed out twice and is to be retried. The
    deploy also took `/var/backups/dunamismax.com/pre-migrate-1e324bc….dump`.
  - Deploy (`with-deploy-lock bash …/deploy/deploy.sh 1e324bc…`): staged
    `releases/1e324bc…`; schema step `adopted: false`, 1 migration of 1
    available, 0 rows, the empty-content digest; privilege report: production
    roles verified. Candidate: 192 HTTP checks (empty blog). Switch, restart;
    192 HTTP checks on the live port; `web-live`:
    `/opt/node-v26.13.1-linux-x64/bin/node`, `releases/1e324bc…`, revision
    `1e324bc…`, `current`. Public HTTPS: 192 HTTP checks.
  - Independent checks, from outside the server: `/healthz` reports `1e324bc`
    with `"database":"ok"`; `/projects` shows the five corrected cards and none
    of the replaced wording ("Python table server", "Not yet deployed", "35
    runnable"); fifteen cards; no `<script>`; the www redirect answers 301.

## Host contract alignment (November 21, 2026)

M.5. Tooling only: no page, copy, route, schema or stylesheet change; `/healthz`
now reports the revision and a database check. First release with
`deploy/build.sh` and `deploy/deploy.sh`.

- [x] Released to production (owner-requested), November 21, 2026 at
  15:39:52–15:39:57 UTC: `be15ef5` → `f2cb23c`.
  - Source: `1546441` and `f2cb23c` pushed to GitHub and Codeberg (`git push`
    updated both); VM checkout clean at `f2cb23c`.
  - Build (`deploy/build.sh`, sawyer, outside the lock, Node 26.13.1 and pnpm
    12.18.0): svelte-check 0 errors and 0 warnings, db:check, 10 unit tests,
    production build, rehearsal (PostgreSQL suite passed; 197 populated / 194
    outage / 197 recovered HTTP checks), `bash -n`, shellcheck. Release 20 MB.
  - Pre-release backup: not the D-9 host backup (see **Now**). The deploy took
    `/var/backups/dunamismax.com/pre-migrate-f2cb23c….dump` (root, 0600).
  - Deploy (`with-deploy-lock bash …/deploy/deploy.sh f2cb23c…`): staged
    `releases/f2cb23c…`; schema step `adopted: false`, 1 migration of 1
    available, 0 rows, the empty-content digest; journal 1 row = 1 entry;
    privilege report: production roles verified. Candidate on port 4400 as
    `dunamismax-web` under the new unit: `/healthz` reported `f2cb23c` with
    `"database":"ok"`, 192 HTTP checks (empty blog). Switch, restart; port
    4311 `/healthz` reported `f2cb23c`, 192 HTTP checks; `web-live`:
    `/opt/node-v26.13.1-linux-x64/bin/node`, `releases/f2cb23c…`, revision
    `f2cb23c…`, `current`. Caddy fragment unchanged (not reloaded). Public
    HTTPS: 192 HTTP checks; www redirect keeps path and query.
  - Independent checks: `dunamismax` active, 0 restarts, ExecMainStatus 0, user
    `dunamismax-web`; installed unit equals `deploy/dunamismax.service`; only
    4311 and 5432 on loopback, no candidate left; no failed units; unit
    journal since the restart has no warning or error lines. Public `/`,
    `/about`, `/projects`, `/blog`, `/feed.xml` 200, `/missing` 404, `/healthz`
    200 with the revision; CSP, HSTS and nosniff present; no `<script>`;
    `dunamismax-posts --help` runs on Node 26; the ten other public sites 200.
  - Rollback material removed: `/srv/www/dunamismax.com/last-web-rollback`,
    and `previous-*` and `site.caddy` from
    `/root/dunamismax-web-20261121T020152Z` (its evidence logs are kept).
  - Post-release backup and `applications-verify`: not run here (they write
    the ubuntu-vm-backup repository); the 07:30 UTC daily backup runs them.
    The probe starts `dist/cli/bin/server.js` with `PG*` variables on
    `/opt/node-26`, which this release supports.

## Boundary and release-evidence maintenance (November 21, 2026 UTC)

M.3 and M.4. No page, copy, route, schema or stylesheet change. One definition
of the HTTP boundary (`src/lib/http.ts`, `SLUG_PATTERN`); `/robots.txt` and
`/manifest.webmanifest` now carry the five-minute cache they always declared;
the HTTP checks pin security headers and cache policy; `cutover.sh` and
`prepare.sh` keep their evidence; `make verify`; shell checks in CI. The commit
also carries the M.1 record below. Local evidence is under M.3 in
[Steps](#steps).

- [x] Released to production (owner-authorized), November 21, 2026 at
  02:01:52 UTC (November 20, 9:01 p.m. Eastern): `eeeb06d` → `be15ef5`.
  - Source: `be15ef5` pushed to GitHub and Codeberg (both tips verified);
    GitHub Actions Verify passed, including the new shell step; VM checkout
    fast-forwarded as `sawyer`, clean. `deploy/prepare.sh` candidate passed
    svelte-check (0 errors, 0 warnings), 10 unit tests, build, shellcheck, the
    PostgreSQL database test and the PG 18 rehearsal; its
    `.candidate-rehearsal.log` reads 195 populated / 192 outage / 195
    recovered HTTP checks.
  - Pre-release: `bin/backup --push` passed at 01:54 UTC, snapshot `b38bd15`
    verified on both mirrors; its own restore verification passed
    (`postgres-verify` 13 databases, `applications-verify` 18 artifacts,
    dunamismax.com `eeeb06d` HTTP 200 from restored data). Then
    `restore check` 133 files, 0 failures, and `restore postgres-verify`
    13 databases.
  - Cutover under `with-deploy-lock`, checkpoint
    `/root/dunamismax-web-20261121T020152Z`, `completed-at` 02:01:56 UTC.
    `schema-step.log`: `adopted: false`, 1 migration of 1 available, 0 rows,
    the empty-content digest. Privilege report: production roles verified.
    Candidate and public production each passed 189 HTTP checks (empty
    blog). Full Caddy config valid. No shared service restarted.
  - Independent checks: current → `be15ef5`; dunamismax active and running,
    ExecMainStatus 0, 0 restarts, user dunamismax-web; 4311 and 5432
    loopback-only, 4323 closed; no failed units; no error lines in the unit
    log since cutover; caddy and postgresql@18-main active. Public HTTPS: /,
    /projects (15 cards), /about, /contact, /blog, /feed.xml, /healthz 200
    and no-store; /missing 404; POST 405; `/robots.txt`,
    `/manifest.webmanifest` and `/css/site.css` cached 300 s and `/icon.svg`
    one day; CSP, nosniff, referrer and permissions headers present; no
    `<script>`; www 301 preserves path and query; the nine other public
    sites 200.
  - Rollback: `rollback.sh CHECKPOINT --check` passed under the lock; not
    performed.
  - Post-release: `bin/backup --push` passed at 02:05 UTC, snapshot `f536f58`
    verified on both mirrors; inventory records `current=be15ef5`, 13
    releases; `applications-verify` passed, 18 artifacts, and served
    dunamismax.com `be15ef5` with HTTP 200 from restored data;
    `postgres-verify` 13 databases.

## Portfolio updates (November 20, 2026)

Content-only change (M.2): `src/lib/projects.ts`, one line each of Home and
About copy, and docs. Routes, schema, server, deployment scripts and the
stylesheet are unchanged. A since-retired game card shows its prototype
(`3605c15`); the Imaging Services demo and RustDesk remote
support name SvelteKit instead of Astro; the C course links
cfromthegroundup.com with the mdBook edition as a mirror (`eeeb06d`).
Evidence: [docs/portfolio.md](docs/portfolio.md#verified-entries).

- [x] Local: `npm run check` (0 errors, 0 warnings), `npm run db:check`,
  `npm test` (6 of 6) on Node 24.22.3; production build and 129 HTTP checks
  (empty) against a local server; `git diff --check`.
- [x] Released to production (owner-authorized), November 20, 2026 at
  23:00:34 UTC: `fb9ea59` → `eeeb06d`.
  - Source: `eeeb06d` pushed to GitHub and Codeberg (both tips verified);
    VM checkout fast-forwarded; `deploy/prepare.sh` candidate passed
    svelte-check (0 errors, 0 warnings), unit tests, build, shellcheck, the
    PostgreSQL database test and the PG 18 rehearsal (135 populated / 132
    outage / 135 recovered HTTP checks).
  - Pre-release: the first two `bin/backup --push` runs failed (media
    staging out of `/tmp` space, then the stale RiverMind web requirement);
    after the ubuntu-vm-backup fixes, snapshot `b0be8a5` committed and both
    mirrors verified; its own restore verification passed; `restore check`
    131 files, 0 failures; `postgres-verify` 12 databases;
    `applications-verify` 18 artifacts.
  - Cutover under `with-deploy-lock`, checkpoint
    `/root/dunamismax-web-20261120T230030Z`. Schema step no-op
    (`adopted: false`, 1 migration, 0 rows); production roles verified;
    candidate HTTP checks passed; full Caddy config valid; public production
    129 HTTP checks (empty blog). No shared service restarted.
  - Independent checks: current → `eeeb06d`; dunamismax active,
    ExecMainStatus 0, 0 restarts, user dunamismax-web; 4311 and 5432
    loopback-only; no failed units; no error lines in the unit log since
    cutover; caddy and postgresql@18-main active. Public HTTPS: /,
    /projects (15 cards), /about, /blog, /feed.xml, /healthz 200; no Astro
    on /projects or /about; CSP and no-store present; no `<script>`; www
    301 preserves path and query; the eight other public sites 200.
  - Rollback: `rollback.sh CHECKPOINT --check` passed under the lock; not
    performed.
  - Post-release: `bin/backup --push` snapshot `49de3de`, both mirrors
    verified, inventory records `current=eeeb06d`; `applications-verify`
    passed, 18 artifacts.

## Refresh record and deployment names (November 20, 2026)

Two cutovers between the portfolio refresh (`4fbdc4f`) and the portfolio
updates (`eeeb06d`) were not recorded when they happened. This record (M.1)
was written afterwards from a read-only inspection of the host at 01:35 UTC on
November 21, 2026: the root-only cutover checkpoints, the unit journal, the
candidate directories, the ubuntu-vm-backup history and GitHub Actions. It
gives the evidence that survives and says which parts do not. Nothing on the
host was changed to write it.

Neither release changed a page, route, schema or stylesheet. `aef964e` only
adds the refresh release record to BUILD.md. `fb9ea59` renames the deployment
paths and units in scripts and docs to the host's current names
(`/etc/web-apps`, `/opt/node-runtime`, `/run/web-deploy/lock`,
`dunamismax.service`, `dunamismax-candidate`): 18 files, 72 lines each way.

- [x] `4fbdc4f` → `aef964e`, November 20, 2026 at 14:26:08 UTC.
  - Source: GitHub Actions Verify passed for `aef964e` (push at 14:23 UTC).
    The inventory in backup snapshot `320f76e` (14:24:50 UTC) shows the VM
    checkout at `aef964e` and `current=4fbdc4f`.
  - Candidate: `.candidate-sha256` was written at 14:24:57 UTC.
    `deploy/prepare.sh` writes it only after check, unit tests, build, the
    rehearsal, `bash -n` and shellcheck pass.
  - Cutover: checkpoint `/root/dunamismax-astro-20261120T142608Z`, previous
    release `4fbdc4f`, previous unit active. Privilege report: production
    roles verified. Candidate and public production each passed 129 HTTP
    checks (empty blog). Journal: the candidate served on 4323 from 14:26:09
    to 14:26:10 and the unit restarted at 14:26:10 listening on 4311.
  - Post-release: snapshot `733e5a1` (14:26:53 UTC) holds a new application
    archive and database dump, and its inventory shows `current=aef964e`.
- Host rename, 15:15:34 UTC. Not a cutover from this repository and it has no
  checkpoint here. The journal shows `astro-dunamismax.service` stopping at
  15:15:34 and `dunamismax.service` starting at 15:15:36 on 4311, still
  serving `aef964e`. ubuntu-vm-backup `102f22d` and snapshot `53ef357`
  (15:20:18 UTC) record the renamed unit and publishing wrapper. Until the
  next cutover the live release's own deploy scripts named the old paths.
- [x] `aef964e` → `fb9ea59`, November 20, 2026 at 15:45:07 UTC.
  - Source: committed at 15:20:35 UTC; GitHub Actions Verify passed (push at
    15:20 UTC). The inventory in snapshot `0b1f6f4` shows the VM checkout at
    `fb9ea59` and `current=aef964e`.
  - Candidate: `.candidate-sha256` was written at 15:44:35 UTC.
  - Pre-release: full host snapshot `0b1f6f4` (archives, data, files,
    inventory, metadata, secrets) at 15:42:11 UTC, three minutes before
    cutover, with a fresh dunamismax dump.
  - Cutover: checkpoint `/root/dunamismax-web-20261120T154507Z`, previous
    release `aef964e`, previous unit active. Privilege report: production
    roles verified. Candidate and public production each passed 129 HTTP
    checks (empty blog). Journal: the candidate served on 4323 from 15:45:08
    to 15:45:09 and the unit restarted at 15:45:10 listening on 4311.
  - In service until the M.2 cutover at 23:00:30 UTC: the unit journal for
    that period has five lines and none reports a failure, an error or an
    unavailable database.
  - Post-release: snapshot `570c831` (15:49:04 UTC) holds a new application
    archive and its inventory shows `current=fb9ea59`, eleven releases.
  - Rollback target: the M.2 checkpoint names `fb9ea59` as its previous
    release, and `rollback.sh --check` against it passed during M.2.
- Not recorded for either cutover, and not reconstructed here: verification
  of the Codeberg tip at the time (on November 21 both remotes' `main`
  contain both commits); the candidate's check counts; the output of
  `restore check`, `postgres-verify` and `applications-verify` for the
  surrounding snapshots; the schema step output, which `cutover.sh` did not
  save (a failing step aborts and restores, and the privilege report that
  follows it passed); the independent public checks (CSP, no `<script>`, www
  redirect, sibling sites); and a `rollback.sh --check` against these two
  checkpoints. No pre-release snapshot is distinguishable for `aef964e`
  beyond `320f76e`, a data and inventory snapshot 78 seconds before cutover.

## Portfolio refresh (November 20, 2026)

Content-only change; routes, schema, deployment and the stylesheet are
unchanged. The portfolio grows from eight to fifteen cards in five groups
(games, websites, apps in development, infrastructure, bots/tools/teaching),
generated from the typed inventory in `src/lib/projects.ts`; the home page
shows six featured cards. Home, About, Projects, Blog, footer and metadata copy
now describe the actual stack (SvelteKit/TypeScript/PostgreSQL, plus Go,
Python and Swift where projects use them). Evidence:
[docs/portfolio.md](docs/portfolio.md#november-20-2026-review). All existing
anchors are kept; new ones are `#rivermind-poker`,
`#vincent-sawyer`, `#field-cadence`, `#day-by-word`,
`#c-from-the-ground-up`, `#group-games` and `#group-in-development`.

- [x] Local: `npm run check`, `npm run db:check`, `npm test`, production
  `npm run build`, `bash deploy/rehearse.sh` (135 populated / 132 outage HTTP
  checks), `git diff --check`; mobile light and desktop dark layouts reviewed,
  no horizontal overflow at 375px.
- [x] Released to production (owner-authorized), November 20, 2026 at about
  9:20 a.m. Eastern: `064bca5` → `4fbdc4f`.
  - Source: `4fbdc4f` pushed to GitHub and Codeberg; VM checkout
    fast-forwarded; `deploy/prepare.sh` candidate passed svelte-check, unit,
    build, shellcheck and the PG 18 rehearsal (135 / 132 / 135 HTTP).
  - Pre-release: full `bin/backup --push` passed (`postgres-verify` 9
    databases, `applications-verify` 10 artifacts); `restore check` 108 files,
    0 failures.
  - Cutover under `with-deploy-lock`, checkpoint
    `/root/dunamismax-astro-20261120T142031Z`. Schema step no-op
    (`adopted: false`, 1 migration, 0 rows); production roles verified;
    full Caddy config valid and reloaded; public production 129 HTTP checks
    (empty blog). No shared service restarted.
  - Independent checks: current → `4fbdc4f`; dunamismax active,
    ExecMainStatus 0, 0 restarts, user dunamismax-web; 4311 and 5432
    loopback-only; no failed units; no error lines in the unit log. Public
    HTTPS: /, /projects (15 cards), /about, /feed.xml, /healthz 200; CSP and
    no-store present; no `<script>`; www 301 preserves path and query; the
    seven other public sites 200.
  - Rollback: `rollback.sh CHECKPOINT --check` passed under the lock; not
    performed.
  - Post-release: `bin/backup --push` passed, and `applications-verify`
    served `4fbdc4f` with HTTP 200 from restored data.

## Phase 1 — SvelteKit stack migration (November 20, 2026)

Owner's direction, November 20, 2026: change the planned and implemented stack to
**SvelteKit 3 · Svelte 5 · TypeScript · Tailwind CSS 4 · PostgreSQL 18 + Drizzle
ORM · Node (adapter-node) · Caddy**. This replaces Astro as the web framework.
PostgreSQL, Drizzle, the schema/migrations, roles, publishing CLI, systemd
deployment and Caddy are retained unchanged.

Status: implemented, verified locally and released to production at `064bca5`
(owner-authorized, November 20, 2026). See the local record and the
[production release record](#production-release-record-november-20-2026-eastern).

### 1.1 Framework port

- [x] Pin SvelteKit 3.4.0, Svelte 5.58.1, Vite 8.3.8, @sveltejs/vite-plugin-svelte
  7.3.1, @sveltejs/adapter-node 6.0.5, svelte-check 4.7.8, Tailwind CSS 4.3.5 and
  @tailwindcss/vite 4.3.5 exactly; remove astro, @astrojs/node, @astrojs/check.
  Keep Node 24.22.3 / npm 11.19.1, TypeScript 6.0.3 strict, Drizzle and pg pins.
  Current SvelteKit 3 docs fetched with Context7 (config in `vite.config.ts`,
  `#lib` subpath import, hook types in `@sveltejs/kit/hooks`, `$app/tsconfig`).
- [x] Port pages to `src/routes/`: Home (`+page.server.ts`, honest 200 on outage),
  Blog index/pagination and post detail (`error(404|503)` → `+error.svelte`),
  prerendered About/Contact/Projects (`+page.ts`), `+server.ts` endpoints for
  feed.xml, healthz, robots.txt, manifest.webmanifest and css/site.css.
- [x] Root `+layout.svelte` reproduces head metadata, canonical/OG/Twitter tags,
  noindex rules, skip link, both navs with aria-current and the footer.
  `+layout.ts` sets `csr = false` (zero browser JavaScript); `app.html` has no
  inline style wrapper so the CSP stays unchanged.
- [x] `src/hooks.server.ts` replaces Astro middleware (same headers, 405,
  noindex, Retry-After) and adds a sanitized `handleError`. `bin/server.ts` now
  wraps `dist/web/handler.js`; the allowlist, CSP and cache policy are unchanged,
  so `/_app` and prerendered `__data.json` paths stay 404.
- [x] Tailwind CSS 4: `src/app.css` imports theme and utilities (no preflight)
  and the preserved stylesheet (`src/styles/site.css`) as the components layer;
  utilities are scanned only from `.svelte` files. The compiled stylesheet is a
  prerendered endpoint at the preserved `/css/site.css` URL with a content hash.
- [x] Keep `dist/cli/bin/*.js` entry points so `deploy/*.sh`, the systemd unit
  and the publishing wrapper work unchanged, and rollback to the retained Astro
  release stays valid (no schema change). Host contract names (`astro-*`) kept.
- [x] Update only this site's stack card and footer colophon to the new stack.
  Profile copy and other projects' Astro claims are unchanged (they describe
  other deployments and Stephen's experience; change only with evidence).

### 1.2 Release

- [x] Commit and push main; GitHub Actions Verify passed on Ubuntu for `10ee7d4`
  (check, db:check, unit, build, PG 18 rehearsal, audit).
- [x] On the VM: `deploy/prepare.sh`, backup/restore verification, then locked
  cutover. Evidence below. The shared backup inventory was then updated for a sibling
  SvelteKit build and a full verified host snapshot taken (see the record).

### Local verification record (November 20, 2026 Eastern)

Local implementation only; not a release record. macOS, Node 24.22.3 /
npm 11.19.1 (mise), Homebrew PostgreSQL 18.6.

- `npm ci` from the regenerated lockfile; `npm audit` 0 vulnerabilities.
- `npm run check`: svelte-kit sync, svelte-check 0 errors / 0 warnings, tsc clean.
- `npm run db:check`: drizzle-kit check passes, no schema changes.
- `npm test`: 6 unit tests pass. `APP_ENV=production npm run build` passes;
  prerendered pages contain no `<script>`, inline style or event handler.
- `bash deploy/rehearse.sh` on PostgreSQL 18.6: database suite passes; HTTP
  130 populated / 127 outage / 130 recovered (two new private paths:
  `/src/app.css`, `/_app/version.json`; `/dist/web/handler.js` replaces the
  Astro entry path).
- Browser comparison against live production (Astro `e1c292c` or later) using
  computed styles and box sizes of every body element: Home at 1280 px dark is
  identical except the intentionally changed dunamismax.com stack chips and
  footer colophon; About, Contact, Blog and 404 at 375 px light are identical.
- `bash -n` and `shellcheck -x deploy/*.sh` pass; `git diff --check` clean.

### Production release record (November 20, 2026 Eastern)

Owner-authorized. Separate from the local record above and from Phase 0.

- Source: `10ee7d4` (port), `62dbde1` (keep ignoring the retired `.astro/`
  cache so the VM checkout stays clean for prepare) and `064bca5` (log only
  unexpected server errors; SvelteKit 3 passes routine 404s to `handleError`).
  GitHub and Codeberg tips verified after each push; VM checkout fast-forwarded.
- Restore-drill compatibility: the host's `applications-verify` reinstalls with
  `npm ci --omit=dev --ignore-scripts` and runs `dist/cli/bin/server.js`
  (inventory entry unchanged). A local copy of the build with only production
  dependencies served /, /blog, /about, /feed.xml, /healthz and /css/site.css 200.
- Pre-release backup: the full `bin/backup --push` **failed** in application
  archiving because a sibling site had just been redeployed by another
  session as SvelteKit (`build/`), while `config/applications.json` still
  expects its `dist/server/entry.mjs`. Not caused or changed here. In its place:
  `dunamismax-backup.service` (fresh dunamismax dump, isolated postgres-verify
  PASS) before each cutover, `restore check` 108 files / 0 failures, and
  `restore postgres-verify` 9 databases PASS.
- `deploy/prepare.sh` on the VM for both candidates: svelte-check 0/0, unit,
  build, PG 18 rehearsal 130 / 127 / 130 HTTP.
- Cutover 1 under `with-deploy-lock` at about 8:45 a.m. Eastern: `e1c292c` →
  `62dbde1`, checkpoint `/root/dunamismax-astro-20261120T134522Z`. Schema step
  no-op (`adopted: false`, 1 migration, 0 rows, empty-content digest);
  privilege report passed; candidate and public production 124 HTTP checks
  each (empty blog); Caddy validated and reloaded; no shared service restarted.
- Cutover 2 at about 8:48 a.m. Eastern: `62dbde1` → `064bca5`, checkpoint
  `/root/dunamismax-astro-20261120T134852Z`; same schema/privilege/124-check
  results. No `Request failed` lines after it, versus 20 from 404 checks before.
- Independent checks: current → `064bca5`; dunamismax active,
  ExecMainStatus 0, user dunamismax-web, only web.env; 127.0.0.1:4311 and
  PG 127.0.0.1:5432 loopback-only; no failed units; `dunamismax-posts list`
  works. Public HTTPS: CSP/nosniff/referrer headers, no-store, no `<script>`,
  /healthz ok, /css/site.css cached 300 s, www 301 preserves path/query,
  Let's Encrypt certificate valid to 2027-01-04, all five host sites 200.
- Rollback: `rollback.sh CHECKPOINT --check` passed under the lock for both
  checkpoints; Astro `e1c292c` remains retained and schema-compatible. No
  rollback was performed.
- Post-release: `dunamismax-backup.service` archive verified (postgres-verify
  PASS). ubuntu-vm-backup `8124335` pointed the sibling site's inventory entry at
  `build/index.js` (sites may declare a build `output`; archives skip
  `.svelte-kit`). Full `bin/backup --push` then passed: snapshot `989fde9` on
  both backup remotes, `restore check` 108 / 0 failures, `postgres-verify` 9
  databases, and `applications-verify` 10 artifacts with dunamismax.com
  `064bca5` HTTP 200 from restored data.

## Phase 0 — Astro/PostgreSQL stack alignment (first)

Historical: superseded as the framework direction by Phase 1. The Drizzle
adoption below remains current and in production.

Owner's final direction, November 2, 2026 Eastern: retain Astro and PostgreSQL.
This replaces the Next.js rewrite and the subsequently withdrawn SQLite plan.
Python and Swift are used only when this project actually needs them or the
owner requests them.

Status: Drizzle adoption is implemented, verified locally and released to
production at `e1c292c` (owner-authorized, November 2, 2026). See the
[local verification record](#local-verification-record-november-2-2026-eastern)
and [production release record](#production-release-record-november-2-2026-eastern).
The former open item (a Caddy Cloudflare DNS-challenge assumption) was closed by
the owner's clarification on November 2, 2026: no such setup is part of the stack.

### 0.1 Preserve the working application and establish the baseline

- [x] Read AGENTS, README and docs/architecture.md, docs/content.md,
  docs/production.md, docs/migration.md and docs/portfolio.md. Inspect status,
  branch, identity and remotes; work on main only and pull --ff-only when clean.
- [x] Run the current gates below and capture actual source/runtime evidence.
  Do not assume production has no posts from the October zero-row import.
- [x] Retain Astro 7.4.2, @astrojs/node 11.1.9 standalone, strict TypeScript
  6.0.3, Node 24.22.3/npm 11.19.1, existing pages/components/CSS and systemd
  deployment unless a verified compatibility issue requires a coordinated update.
  Pin exact dependencies and use npm ci. Fetch current Context7 documentation
  before selecting compatible Drizzle ORM/Kit versions and migration APIs.
- [x] Keep the current split: About/Contact/Projects prerender, while Home,
  blog/detail and RSS query PostgreSQL on demand. This database-backed blog
  needs SSR; converting it to static output would break live publication.
  Purely static future projects can be served directly by Caddy.
- [x] Preserve all routes, eight project cards/order/anchors, approved copy,
  metadata, RSS, canonical origin, contact links, skip links, aria-current,
  dark/light CSS and mobile layout. Keep zero browser scripts/inline styles and
  the existing CSP. No React island, Tailwind or shadcn/ui is needed for this
  migration; use them only for a future UI requirement. No nonce/rendering
  changes from the cancelled Next.js plan should be implemented.

### 0.2 Adopt Drizzle with the existing PostgreSQL database

The retained part of the common stack still calls for a TypeScript schema and
reviewed migrations. The current app uses pg directly and database/schema.sql;
Drizzle adoption is the remaining implementation work, not a framework rewrite.

- [x] Add src/db/schema.ts, server/operator connection modules, drizzle.config.ts
  and committed drizzle/ SQL migrations/snapshots. Use Drizzle's node-postgres
  driver with the existing lazy bounded pool, timeouts and sanitized errors.
  No hosted database, new production database or SQLite/libSQL driver is needed.
- [x] Model app.posts and app.public_posts from database/schema.sql. Preserve
  bigint identity/sequence, C-collated unique slug, constraints, publication
  index, title/excerpt Unicode limits, body byte limit, statuses and timestamptz
  instants. Preserve full timestamp precision and avoid unsafe bigint coercion.
- [x] Preserve the owner-controlled security_barrier publication view, filtered
  by published status and PostgreSQL CURRENT_TIMESTAMP. Web queries the view
  only, never app.posts with an application-only visibility filter. Maintain
  schema privileges, sequence permissions and role-escalation denials using
  reviewed custom SQL where the schema generator cannot express them.
- [x] Retain database dunamismax, schema app, NOLOGIN owner dunamismax_owner,
  read-only dunamismax_web, bounded dunamismax_publishing and operator-only
  dunamismax_migration. Web cannot SELECT the private table or write/DDL;
  publisher has SELECT/INSERT/UPDATE and required sequence use, not DELETE/DDL.
  Keep the migration journal inaccessible to web and publishing identities.
- [x] Rehearse fresh installation and baseline adoption on nonempty disposable
  PostgreSQL restores. Compare schema, ACLs, every stored field, row counts,
  IDs/sequence and ordered full-content SHA256 before recording a baseline as
  applied. Scope introspection to this app, review the SQL and prove repeated
  migrations are no-ops. No blind push/reset/drop, replay of CREATE against
  existing data, reimport of MySQL or generation from guessed production state.
- [x] Make generated migrations the authoritative schema evolution path;
  adapt bin/schema.ts and database/schema.sql so there are not two divergent
  schema sources. Migration credentials remain operator-only, outside builds
  and web startup. Keep reviewed raw SQL for PostgreSQL-specific constraints,
  grants and views when necessary; ORM adoption must not weaken boundaries.

### 0.3 Adapt data access, publishing and verification in place

| Existing file / surface | Required work |
| --- | --- |
| src/lib/posts.ts | Use Drizzle view queries; preserve ordering by published_at/id descending, limits, offsets, lazy pool and deadlines |
| src/lib/publisher.ts | Port transactions/row locks to Drizzle; preserve create/edit/validate/publish/schedule/unpublish semantics |
| bin/posts.ts, src/lib/credentials.ts | Keep the TypeScript CLI/interface and independent protected config; no Python rewrite is needed |
| bin/schema.ts, bin/verify-database.ts | Apply reviewed Drizzle migrations separately; retain actual PG permission-denial tests |
| bin/migrate-data.ts | Historical MySQL import is not the new migration; retain/remove only after checking recovery needs |
| tests/database.ts, deploy/rehearse.sh | Exercise fresh/adopted schemas, real role denials, SQL binding, publishing lifecycle and populated/outage/recovery HTTP |
| package.json, tsconfig.cli.json, Makefile, CI | Include schema/migration modules, exact pins, explicit checks and isolated migration rehearsals |
| deploy/prepare.sh, cutover.sh, lib.sh, rollback.sh, posts-wrapper.sh | Adapt schema/tool artifact paths only as required; retain locks, expected-current guard, independent credentials and rollback |

- [x] Keep draft-by-default creation, immutable slugs and edit preserving
  status/date. Validate writes nothing; publish uses database time; scheduling
  requires explicit offset and future database time; unpublish retains date.
  Keep plain text escaping and both RSS encoding layers, Unicode/byte limits,
  protected body-file/stdin handling and private list/show output.
- [x] Preserve database-clock scheduling without rebuild, restart, timer or
  cache invalidation. Do not bake or persistently cache post data. Test due-time
  publication and immediate unpublish on list/count/detail/RSS.
- [x] Keep bin/server.ts as the uniform method/header/path boundary before
  Astro static/SSR handling. Preserve GET/HEAD-only/405, private-path 404/noindex,
  honest home 200 fallback and blog/post/feed 503 with Retry-After: 60/no-store.
- [x] Keep content and credentials out of build artifacts/logs. No production
  database credentials during build; build and DB-independent pages/health
  must work with the database unavailable. Missing production config fails
  clearly; only explicit local/test configuration allows empty preview.
- [x] Run current check/unit/build and isolated PG rehearsal after application
  changes. Expand tests for Drizzle baseline replay and unchanged privileges.
  Review browser at 320/375/768/1440 in both schemes if presentation changes.
  Run bash syntax/ShellCheck for edited shell and always git diff --check.

### 0.4 Keep the existing self-hosted deployment and backup model

- [x] Keep the site-scoped systemd Node service on 127.0.0.1:4311, native PG
  loopback-only, existing Caddy fragment/custom binary and protected per-role
  env files. Containerization/Compose is optional, not required work. If ever
  chosen, document loopback-only port publishing and safe native-PG connectivity
  before changing it; never expose PG to make a container connection work.
- [x] Build/test isolated candidates before taking the existing shared deployment
  lock. Hold descriptor 9 for the full privileged cutover/rollback. Exclude
  publishing while migrating; apply only additive, rollback-compatible schema
  changes. Keep immutable commit releases and atomic current pointers. Do not
  restart shared PostgreSQL/Caddy or modify sibling apps.
- [x] Verify DNS and TLS. *(Owner, November 2, 2026: domains are on Cloudflare
  with DNS-only records the owner manages himself, pointing at the server's
  public IP; Caddy is the reverse proxy and obtains its own Let's Encrypt
  certificates. No Cloudflare DNS challenge, Caddy DNS plugin, token or proxy
  mode is part of the stack.)* Verified November 2: dunamismax.com/www resolve
  directly to the origin, and origin TLS is a valid Let's Encrypt certificate
  (expires 2027-01-04). Caddy was not modified here.
- [x] Retain nightly pg_dump backups, encrypted off-server copies and isolated
  restore checks including data, roles, ACLs, Drizzle journal and app release.
  Confirm actual backup/restore evidence before a release. Litestream/R2 SQLite
  replication, WAL/busy_timeout settings and SQLite files are out of scope.
- [x] Rehearse code rollback against newer PG writes. Do not restore old database
  dumps or divergent MySQL over authoritative data; stop for reconciliation if
  an old release is incompatible. Retain existing backup timers/recovery sources.

### 0.5 Conditional technologies and completion

- [x] Add no Python or Swift code/toolchain here unless a concrete project need
  or explicit request exists. Existing TypeScript publishing/maintenance tools
  remain TypeScript. Preserve factual portfolio references to other projects'
  Python work; these are not dependencies of this site.
- [x] If a future native Apple app is needed/requested, use Swift/SwiftUI and
  HTTPS Astro endpoints, with SwiftData or GRDB only for actual local storage
  needs. Record Swift version, minimum OS targets, observation conventions and
  a verified xcodebuild/test command then. Do not scaffold a native app now.
- [x] If a future Python utility is needed/requested, use uv and Ruff, with
  Typer/httpx/Pydantic only as useful and systemd timers for recurring jobs.
  It must use project-authorized PG credentials or an API, not an SQLite file.
- [x] Astro Actions/forms, API endpoints for clients, React islands, Tailwind/
  shadcn, Better Auth and AI SDK remain available when a real feature needs
  them. Current portfolio has no public writes, accounts, payments, AI or native
  client. Do not install these speculatively or weaken the read-only surface.
- [x] Update README/architecture/content/production and AGENTS to the delivered
  Drizzle paths/commands; public stack claims change only with verified evidence.
  No changes to sibling stack claims based on a shared prompt. Keep old migration
  acceptance dated and separate from new local checks/live release acceptance.
- [x] Mark local completion only after actual checks. Production deployment
  requires release authorization; this docs assignment does not deploy. For a
  release record commit, verified remote tips, service/listener, data/privileges,
  public HTTP/privacy/TLS, backup/restore and rollback evidence separately.

### Local verification record (November 2, 2026 Eastern)

Local implementation only; not a release record. Toolchain Node 24.22.1 /
npm 11.19.1 (mise), Homebrew PostgreSQL 18.6 and 17.11 on macOS.

- Baseline before changes: check 0 errors, 6 unit tests, production build, and
  rehearsal (database suite; HTTP 115 populated / 112 outage / 115 recovered).
- Production, read-only over authorized root SSH: active release `cfade65`,
  `app.posts` 0 rows, sequence unused, no `drizzle` schema, PostgreSQL 18.6.
  Owner default privileges in app grant publishing SELECT/INSERT/UPDATE on new
  relations (including the existing view) — hence the separate journal schema.
  The normalized catalog of schema app was captured as
  `database/baseline-catalog.json` (read-only transaction).
- Selected stable drizzle-orm 0.45.4 / drizzle-kit 0.31.11 (1.0 still RC) after
  Context7 docs. npm override pins drizzle-kit's nested esbuild; audit clean.
- Generated `drizzle/0000_baseline.sql`; removed CREATE SCHEMA (host bootstrap)
  and appended the reviewed grants. `drizzle-kit check` passes and generate
  reports no drift (`npm run db:check`); an injected schema change fails it.
- Rehearsal on PostgreSQL 18 and 17, with a fixture mirroring production roles,
  database/schema ACLs and default privileges: fresh install equals the
  production catalog; repeated runs are no-ops; a populated pre-Drizzle database
  (MySQL-import fixture, microsecond instants, advanced sequence) and its
  pg_dump/pg_restore copy were adopted with identical catalog, rows, IDs,
  sequence and full-content SHA256; a drifted ACL is refused with no journal
  created. Web/publisher journal access and all prior role denials fail as
  expected. Drizzle web reads, publisher lifecycle, SQL binding, due-time
  publication and immediate unpublish (count/detail/latest), timestamp
  preservation on edit/unpublish and parameter-free CLI errors pass. HTTP
  124 populated / 121 outage / 124 recovered (new private-path checks).
- No presentation change, so browser review was not repeated. Shell scripts:
  only rehearse.sh exports PGBIN; bash -n and ShellCheck pass.

### Production release record (November 2, 2026 Eastern)

Owner-authorized release of `e1c292c7c999f3dc96f54384fd9350e008339a18`,
replacing `cfade65`. Separate from the local record above and from the October
migration acceptance.

- Source: main pushed; GitHub and Codeberg tips both verified at `e1c292c`.
  VM checkout fast-forwarded; `deploy/prepare.sh` built the isolated candidate
  (check 0 errors, 6 unit tests, build, PG 18 rehearsal 124/121/124 HTTP);
  `db:check` and `npm audit` clean in the candidate.
- Pre-release host backup `f650974` (pushed, both backup remotes verified),
  `restore check` 95 files / 0 failures, `restore postgres-verify` 7 databases.
- Cutover under `with-deploy-lock` (exclusive; publishing excluded) at about
  3:18 p.m. Eastern, checkpoint `/root/dunamismax-astro-20261102T201802Z`.
  Schema step: `adopted: true`, 1 migration, 0 rows, digest unchanged.
  Privilege report passed, including web/publisher denial on the journal.
  Candidate service and public production each passed 118 HTTP checks; the
  www redirect check passed. No shared service was restarted (Caddy reload).
- Independent checks: current → `e1c292c`; dunamismax active, ExecMainStatus
  0, user dunamismax-web, only web.env; 127.0.0.1:4311 and PG
  127.0.0.1:5432 loopback-only; no failed units. Journal holds one row whose hash
  equals SHA256 of `drizzle/0000_baseline.sql`; `drizzle` schema owner-only;
  app catalog still equals `database/baseline-catalog.json`. The installed
  `dunamismax-posts list` works through Drizzle. HTTPS: CSP and no-store
  present, /healthz ok, www 301 preserves path/query, all five host sites 200.
- Rollback: `rollback.sh CHECKPOINT --check` passed under the lock. The retained
  `cfade65` release, run temporarily on 127.0.0.1:4323 with only web.env against
  the adopted live database, passed its own 109-check suite; locally it passed
  115 populated checks against a database migrated and written by `e1c292c`.
  No production rollback was performed.
- Post-release host backup `44a3cac` pushed; `restore check` 95 / 0 failures,
  `postgres-verify` 7 databases (dunamismax including the journal schema), and
  `applications-verify` served `e1c292c` from restored PostgreSQL with HTTP 200.
  A later unrelated snapshot `3d1d352` is the tip of both backup remotes.

### References for implementation

Recheck current, version-compatible docs with Context7; avoid stale CLI examples
or introspection instructions for another SQL dialect.

- [Migrating to SvelteKit 3](https://svelte.dev/docs/kit/migrating-to-sveltekit-3)
- [SvelteKit adapter-node](https://svelte.dev/docs/kit/adapter-node)
- [Tailwind CSS: disabling preflight](https://tailwindcss.com/docs/preflight)
- [Astro Node adapter](https://docs.astro.build/en/guides/integrations-guide/node/) (historical)
- [Drizzle with existing PostgreSQL](https://orm.drizzle.team/docs/get-started/postgresql-existing)
- [Drizzle schema introspection](https://orm.drizzle.team/docs/drizzle-kit-pull)
- [Drizzle migrations](https://orm.drizzle.team/docs/migrations)

## Existing Astro/PostgreSQL verification (historical acceptance)

Astro/strict TypeScript/PostgreSQL replaces this repository’s PHP implementation.
Preserved: approved portfolio, routes, CSS/icon, metadata, RSS/plain text,
pagination, zero browser scripts, draft privacy and database outage behavior.
About/Contact/Projects prerender; PostgreSQL remains authoritative for posts.

Production was verified at release `c93aaec` on October 22, 2026 Eastern. The public
109-check HTTP suite, live database privileges, guarded rollback check and
post-cutover encrypted backup/restore verification passed. Backup snapshot
`12e8d86` was verified on both backup remotes. See the acceptance record below.

The acceptance record is [docs/migration.md](docs/migration.md), which also
holds the 249-check baseline of the PHP implementation it replaced.
