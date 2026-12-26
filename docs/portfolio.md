# Portfolio evidence

The site's portfolio is the typed inventory in `src/lib/projects.ts`. Recheck
a project's running service, its repository documentation and its public
HTTPS response before changing a status, stack or description, and record the
evidence here. Sections below are dated; older ones are history, not the
current state.

## December 26, 2026 static build

The portfolio’s own card and footer describe the verified SvelteKit static
build served by Caddy. The eight projects, six featured cards, anchors,
other project descriptions and résumé remain unchanged.

## December 26, 2026 retirement

The owner retired the poker site. Both services and the Caddy route are gone.
Removed its project, empty group, links, and résumé entry. Home now features
the existing Apologetics card. The portfolio contains eight projects.

## December 23, 2026 review: Day by Word retired

Owner request, December 23, 2026: the project is retired, so its website and
server footprint, its App Store listing and its place in the portfolio go.

- **Removed:** the card in `group-apps`, its place in Home's featured six (this
  site's own card returns to it), the About, Work and Services mentions and
  the résumé entry; `/resume.pdf` rebuilt with `bash resume/build.sh`. The
  Services example for iPhone and iPad apps now links to vincentsawyer.org.
- **App count:** one native iPhone and iPad app on the App Store
  (vincentsawyer.org).
- **Host website count:** eight public websites (the nine of December 15
  without `daybyword.com`) and one preview.

## December 15, 2026 review: vincentsawyer.org highlighted (BUILD D-12)

Owner request, December 15, 2026: highlight vincentsawyer.org, his father's
ministry site, on this site and on the profile README, linking to the public
website because its GitHub and Codeberg repositories are private. This is the
one exception to the December 4 public-source rule.

- **Repository:** `dunamismax/vincentsawyer.org` is private
  (`gh repo view --json visibility`). The card has no source link, and the HTTP
  test refuses one.
- **Live site:** `https://vincentsawyer.org` HTTP 200 without `noindex`;
  `/healthz` reports revision `abf6f2a` with `database: ok`;
  `vincentsawyer-web` active on `127.0.0.1:4330`. App Store listing
  `id6842443242` HTTP 200.
- **Claims, from the live Home page and the repository's `README.md`, `AGENTS.md`
  and `pipeline/README.md`:** 1,644 published recordings (1991 to 2026, stated
  as "more than 1,600"), the 340 "Faithful Word" radio broadcasts, 1,369 sermon
  notes ("about 1,370"), 41 courses as free PDFs, Browse by Scripture, search
  across notes, syllabi and sermon transcripts (transcripts are searched, never
  shown), sermon and radio podcast feeds, the book reader, and the free native
  SwiftUI iPhone and iPad app (no third-party dependencies, offline audio, no
  tracking) on its `/api/v1` JSON API. The on-device pipeline is Python
  (Parakeet transcription, ECAPA voice check). The store and admin are still
  not described.
- **Placement:** `group-apps` after Day by Word, anchor `#vincent-sawyer`
  (the anchor it had before December 4), and in Home's featured six in place of
  dunamismax.com's own card. The résumé's App Store line names it again.
- **Host website count:** unchanged; vincentsawyer.org was already one of the
  nine public websites.

## December 15, 2026 review: Apologetics added

Owner request, December 15, 2026: add apologetics.page to the portfolio.
Reviewed against `gh repo list dunamismax --visibility public`, the local
`~/github/apologetics` checkout (`README.md`, `AGENTS.md`, `content/`), public
HTTPS responses from outside the server, and a read-only inspection of
`root@ubuntu-vm` (Caddy site files, the `apologetics` unit and its release link).

- **Public GitHub repositories:** ten — the nine of December 11 plus
  `apologetics` (public on GitHub, mirrored to Codeberg, both verified HTTP 200).
- **Apologetics (`apologetics`, public — added to `group-apps`, not featured on Home):**
  a Christian study and writing desk with a reading site. Published content
  verified in the repository: one essay ("If Jesus Is God, Why Does He Have a
  God?", topic The Trinity) and 13 published short answers; every other piece
  stays draft. Stack from its README and AGENTS: SvelteKit 3, Svelte 5, strict
  TypeScript, Tailwind CSS 4, PostgreSQL 18 through Drizzle (one immutable
  edition per release, read-only web role), Node 26 behind Caddy; no analytics,
  cookies or third-party assets; Quick Answers search is a GET form that works
  without JavaScript. `https://apologetics.page` verified HTTP 200 without
  `noindex`; `/healthz` reports revision `61676ec` with `database: ok`;
  `apologetics.service` active on `127.0.0.1:4332`, `current` →
  `61676ecc308f…`.
- **Host website count:** nine public websites now return HTTP 200 without
  `noindex` (the eight of December 11 plus `apologetics.page`); one returns 200
  with `X-Robots-Tag: noindex, nofollow` (`demo.xrayservice.net`).
  `data.xrayservice.net` answers 404 with `noindex` and `0xvane.dev` failed its
  TLS handshake from outside, so neither is counted. Home's signal bar and
  profile paragraph and the résumé updated to nine public websites and one
  preview; `/resume.pdf` rebuilt with `bash resume/build.sh`.

## December 11, 2026 review: OwnRMM, Rust From The Ground Up, public repos only, and updated pricing

Reviewed on December 11, 2026 against `gh repo list dunamismax --visibility public`,
the local `~/github` checkouts (`README.md` and `BUILD.md`), public HTTPS
responses and headers from outside the server, and a read-only inspection of
`root@ubuntu-vm` (Caddy site files, `bin/web-live`, active systemd services and
timers).

- **Public GitHub repositories verified (`gh repo list dunamismax --visibility public`):**
  nine total — `ownrmm`, `rustfromthegroundup`, `rivermind-poker`,
  `dunamismax.com`, `daybyword`, `dunamismax` (GitHub profile README, no card),
  `c-from-the-ground-up`, `mtg-card-bot` and `go-web-server`. Every private
  repository (`vincentsawyer.org`, `xrayservice`, `imagingservices`,
  `imagingservices_work`, `0xvane.dev`, `lucidpacs`, `elchess`, `RJ-Website`,
  `ubuntu-vm-backup`) remains excluded from the portfolio, with no cards,
  cross-links or project-list mentions.
- **OwnRMM (`ownrmm`, public, MIT — added and highlighted as a primary project):**
  placed first on Home (`featuredProjects`) and first on `/projects` in its own
  `group-systems` ("Systems & infrastructure") group with `highlight: true`
  (gold top border). Verified from `ownrmm/README.md` and `ownrmm/BUILD.md`:
  Phase 0 complete and Phase 1 in progress (wire protocol, release-manifest
  checks, tenant-isolated PostgreSQL 18 schema, hash-chained audit log, and
  operator sign-in with password, TOTP, sessions, roles and step-up; passkeys,
  agent enrollment and Windows agent next); no installable RMM release yet.
  Project site `https://ownrmm.com` verified HTTP 200 (static files served by
  Caddy from `/srv/www/ownrmm.com/current/build`, release `bf2e5bc`, zero JS).
- **Rust From The Ground Up (`rustfromthegroundup`, public, MIT — added):**
  64 runnable Cargo lessons in eight parts, 30 compiler-verified error cards,
  256 compiler-verified quiz questions, 192 self-checking Cargo exercises with
  worked solutions, and Rust Playground links. Course website
  `https://rustfromthegroundup.com` verified HTTP 200 (`rustfromthegroundup.service`
  running release `64f0c05` on Node 26.13.1). The GitHub Pages mirror URL
  (`dunamismax.github.io/rustfromthegroundup/`) returned HTTP 404 (waiting on
  repo Pages setting) and is intentionally omitted from the card links.
- **RiverMind Poker (`rivermind-poker`, public, GPL-3.0):**
  `https://rivermindpoker.com` verified HTTP 200 (`rivermind-poker-web.service`
  at `682e0cc`, `rivermind-poker-voice.service` at `c331970`). Updated card to
  reflect cash tables, tournaments, private home games, built-in Strategy
  Trainer, Rust-trained MCCFR bots with real-time search and embedded postflop
  coaching solver, and TestFlight iPhone app. Removed stale standalone-solver
  wording left on `/projects` and `/about` after FeltPrep's December 10
  retirement.
- **Day by Word (`daybyword`, public):**
  `https://daybyword.com` verified HTTP 200 (`daybyword-web.service` at
  `8530d91`) and Apple App Store `id6829425132` verified HTTP 200.
- **C From The Ground Up (`c-from-the-ground-up`, public):**
  `https://cfromthegroundup.com` verified HTTP 200 (`cfromthegroundup.service`
  at `764f3e9`), GitHub Pages mirror `dunamismax.github.io/c-from-the-ground-up/`
  verified HTTP 200, 181 GitHub stars (account's most-starred public repo).
- **MTG Card Bot (`mtg-card-bot`, public):**
  `mtg-card-bot.service` verified active/running on `ubuntu-vm`.
- **go-web-server (`go-web-server`, public):**
  66 GitHub stars (second most-starred public repo).
- **Host website count:** on `ubuntu-vm`, eight public websites return HTTP 200
  without `noindex` (`dunamismax.com`, `ownrmm.com`, `rustfromthegroundup.com`,
  `cfromthegroundup.com`, `rivermindpoker.com`, `daybyword.com`,
  `vincentsawyer.org`, `xrayservice.net`) and one returns 200 with
  `X-Robots-Tag: noindex, nofollow` (`demo.xrayservice.net`). Both App Store
  listings (`id6829425132` and `id6842443242`) verified HTTP 200. Home's signal
  bar and profile paragraph updated to eight public websites and one
  development preview.
- **Pricing (owner, 2026-12-11, BUILD.md D-10):** custom website build raised
  from $100 to **$250** one time, with **$10 a month** for hosting and a domain
  name (when available and $15 or less). Updated in `src/lib/services.ts` and
  reflected across Home, Services, Contact, footer, site description, manifest
  and RSS feed.
- **Résumé (`resume/resume.html` → `static/resume.pdf`):** added OwnRMM and
  Rust From The Ground Up to Selected Projects, updated C From The Ground Up to
  180+ stars, removed the `(xrayservice.net)` parenthetical from the IT Director
  bullet to match `src/lib/resume.ts`, and rebuilt `static/resume.pdf` (2 pages,
  tagged).

## December 4, 2026 change: public repositories only

The owner asked that the site list only the projects whose repositories are
public, and gave the list of his public GitHub repositories:
`daybyword`, `rivermind-poker`, `dunamismax.com`, `dunamismax`,
`c-from-the-ground-up`, `mtg-card-bot` and `go-web-server`. Visibility was
confirmed the same day with `gh repo list dunamismax`.

- **Removed (private source):** the cards for vincentsawyer.org,
  Redemption Paid in Full, the Imaging Services website, RustDesk
  remote support, Imaging Services office automation, Server backup & recovery
  and Dynamic DNS automation, with their anchors and every cross-link to them
  from About and Services.
- **Kept (public source), six cards:** RiverMind Poker, Day by Word,
  dunamismax.com, MTG Card Bot, C From The
  Ground Up and go-web-server. Their statuses, stacks and descriptions are
  unchanged. The profile repository `dunamismax` has no card.
- **Groups:** three instead of five. `group-games` and `group-developer-tools`
  are unchanged; `group-apps` ("Apps & websites") now holds Day by Word and
  dunamismax.com. `group-in-development`
  and `group-infrastructure` are gone; About links to `/projects`
  instead.
- **Home:** the six featured cards are RiverMind Poker, Day
  by Word, dunamismax.com, MTG Card Bot, C From The Ground Up and go-web-server. No card carries the accent
  border.
- **Résumé** (owner's approval, same day): Selected Projects no longer names
  vincentsawyer.org or redemptionpaidinfull.org. The
  App Store entry now describes Day by Word alone, and "Open source & client
  sites" became "Open source". `static/resume.pdf` was rebuilt with
  `bash resume/build.sh` (two pages, tagged). Nothing else in the résumé
  changed; its summary still counts two native iOS apps on the App Store.
- **Not changed:** the work history on About (`src/lib/resume.ts`), the
  résumé's experience section and the prose statements about what the owner
  operates (site counts, the company's remote support).
- **Copy:** a few phrases were made plainer on Services, Contact and the empty
  Blog page at the owner's request for more professional wording.

The sections below are history and still describe the removed cards.

## December 3, 2026 App Store launches: Day by Word and vincentsawyer.org

Both native iPhone & iPad apps went live on the Apple App Store on December 3,
2026 (confirmed in `daybyword/README.md` and `vincentsawyer.org/README.md`):

- **Day by Word** (`daybyword`, public): promoted from *In development* to
  **Live** (`v1.0`) and moved into `group-apps` ("Websites & apps"), preserving
  `#day-by-word`. Free iPhone & iPad app live on the US Apple App Store
  (`https://apps.apple.com/us/app/day-by-word/id6829425132`), with eight
  original plans, widgets, reminders, Siri/Shortcuts, printable weeks, and
  calendar export, paired with the installable offline web app at
  `https://daybyword.com`.
- **vincentsawyer.org** (private): added direct Apple App Store link
  (`https://apps.apple.com/us/app/vincent-sawyer/id6842443242`, free iPhone &
  iPad app, native Swift 6 / SwiftUI, zero third-party dependencies, offline
  audio, PDFs, and book reader); Android app built with full feature parity and
  signed release bundle awaiting Google Play registration.
- **Counts**: updated to **eleven public websites** (`daybyword.com` moving
  from preview to live alongside the ten public sites below) and **two
  development previews** (`fieldcadence.app`, `demo.xrayservice.net`), plus two
  native iPhone & iPad apps live on the Apple App Store.

## December 3, 2026 review: v1.0.0 releases, Rust stack, and counts

Reviewed on December 3, 2026 against every repository in `~/github`, public
HTTPS responses and headers, and `root@ubuntu-vm` (active services, 0
failed units, Caddy site fragments, DDNS A records, and
updated `ubuntu-vm-backup`).

- **RiverMind Poker** (`rivermind-poker`, public, GPL-3.0): updated to reflect
  `v1.0.0` release (December 3, 2026), removal of the old Python trainer in
  favor of the Rust core and offline MCCFR trainers (`crates/`), E2E encrypted
  table voice, and native SwiftUI iPhone app (1.0.0 build 12 on TestFlight).
- **vincentsawyer.org** (private): updated to 1,980+ published sermon
  recordings (1,984 published of 1,993 in `BUILD.md`), ~1,370 sermon notes, 42
  courses, podcast feeds, and shared `/api/v1/*` mobile API backing native iOS
  (1.0.0 Build 3 submitted for Apple App Review) and Android companion apps.
- **Day by Word** (`daybyword`, public): updated to record iOS/iPadOS `1.0.0`
  (build 168) submitted for Apple App Review on December 2, 2026;
  `daybyword.com` remains a `noindex` development preview until launch.
- **Server backup & recovery** (private): updated to reflect off-site restic
  encryption of snapshots, large media, and poker models alongside `age`, with
  nightly isolated restore verification before publishing.
- **Site & DNS counts**: on `ubuntu-vm`, public websites answering 200 with
  no `noindex` include `cfromthegroundup.com`, `dunamismax.com`,
  `rivermindpoker.com`, `vincentsawyer.org`,
  `xrayservice.net` (plus `daybyword.com` after launch) and previews (`demo.xrayservice.net`), plus one internal/asset
  subdomain (`data.xrayservice.net`). GitHub stars: C From The Ground Up
  178, go-web-server 66.
- **Stack & résumé**: added Rust (Axum, Tokio, Rayon, SQLx, `mls-rs`, `str0m`)
  across Home, About, Services, and `resume/resume.html` → `static/resume.pdf`.

## November 30, 2026 additions: four cards, the site count and the résumé

The owner asked for every project in his GitHub folder to be on the site, for
a new résumé, and said his personal contact details may be published. Each
addition was checked on November 30, 2026 against the repository's README and
BUILD.md, the public HTTPS response from outside the server, and, for what
runs on the host, a read-only look at `ubuntu-vm` (18:03 UTC: twenty running
application services, none failed).

- **Redemption Paid in Full** (`RJ-Website`, private): https://redemptionpaidinfull.org
  answers 200 with no `noindex`. Its README and BUILD.md say it has been live
  since October 13, 2026, with a home page, 33 photos and a 404 page, as plain
  HTML, one stylesheet and one script, edited by the group's leader in his
  hosting account, with photo metadata stripped. It runs on the group's shared
  hosting, not on the owner's server, and the card says so. It joins Home's
  six featured cards as the client website.
- **go-web-server** (`go-web-server`, public): the repository answers 200;
  release 5.0.0 is dated November 22, 2026. The card repeats the README's
  stack table. GitHub shows 66 stars, second to C From The Ground Up's 177
  among the public repositories.
- **Imaging Services office automation** (`imagingservices_work`, private):
  its BUILD.md says in daily use since November 11, 2026, 30 commands and 360
  tests, and its README says what the agents do and what waits for approval.
  The card describes it in general terms and names no customer, price or
  address.
- **Not added**: `toolworks` (its README says it holds no tools),
  `imagingservices_marketing` (no commits), `dunamismax` (the profile README),
  and `xrayservice` and `imagingservices`, which the RustDesk remote support
  and Imaging Services website cards already cover.
- **Site count**: from outside the server, seven sites answer 200 with no
  `noindex` (cfromthegroundup.com, dunamismax.com,
  rivermindpoker.com, vincentsawyer.org,
  xrayservice.net) and three are `noindex` previews (daybyword.com,
  demo.xrayservice.net, fieldcadence.app). Home now says "eight public
  websites, three development previews", and no longer says everything shown
  runs on the owner's server, because the Redemption site does not.
- **The résumé** (`resume/resume.html`, published as `/resume.pdf`): the
  employers, titles, dates and the figures for the earlier roles are from the
  owner's previous résumé. The IT Director entry adds work recorded above and
  in the cards (the office automation, RustDesk, the replacement website) and
  the `imagingservices_work` README's statement that HubSpot was retired into
  QuickBooks. The projects section repeats the cards, plus: "nineteen DNS
  records across eight zones" from `xrayservice` BUILD.md's **Now**, and "more
  than 1,600 sermon recordings from 1991 to 2026, about 1,370 sermon notes, and
  42 courses" from the `vincentsawyer.org` README. "Eleven years" is March 2015
  to November 2026. The older résumé's project list, its React, Elixir and
  Hono skills and its "15+ open-source projects" were left out: those
  repositories are no longer public (ten are), and the site's reviewed stack
  replaced them. Sawyer Visual Media and the FAA Part 107 line are carried
  over from the previous résumé as the owner's statement.

## November 30, 2026 services, pricing and résumé copy

The owner asked for the site to be redesigned and recentred on his services
(BUILD Phase 3). No project card's status, stack or description changed; only
this site's own card says what the site now holds. What the new copy claims,
and what it rests on:

- **The offer** is the owner's statement of November 30, 2026 (BUILD D-10):
  $100 to design and build the initial website, including the customer's
  feedback and tweaks until it is how they want it; $10 a month after that to
  host it on the owner's own server; a domain name included in the $100 when
  it is available and costs $15 or less; other development work of any kind
  by estimate. `src/lib/services.ts` holds the figures. The copy adds no
  turnaround, page limit, refund, renewal or uptime term, and does not call
  estimates free, because the owner stated none of those.
- **Hosting details** on Services ("HTTPS on your own domain name",
  "Monitored, with nightly encrypted backups", "the same server that runs
  this site") describe the shared host as the cards below already record it:
  Caddy issues certificates for every site, and the nightly age-encrypted host backup
  archives every site. They are written as what a hosted customer site would
  get; no customer site is cited as evidence, and the owner should confirm
  them before release (BUILD 3.4).
- **Examples** on Services link only to existing cards (the
  Imaging Services demo, Dynamic DNS automation, MTG Card Bot, RiverMind
  Poker, the apps in development, Server backup & recovery, RustDesk remote
  support) and repeat what those cards say.
- **Work history** on About (`src/lib/resume.ts`) is from the owner's résumé,
  supplied in the session: five roles from March 2015 to the present, with
  the employers, titles, dates and figures as the résumé gives them (the
  20-minute installation, 200 hours a year, 95% first-visit resolution, 50,000
  miles, 30 calls a day). "More than ten years" is March 2015 to November 2026. The
  résumé's phone numbers, personal email address and location were left out at
  first; the owner then said they may be published (section above).
  Its project list and skills table predate the November reviews below (they
  name React, Elixir, Hono and projects that are not in the portfolio), so
  the site keeps its own reviewed skills and project copy instead.
- Home keeps "seven public websites, three development previews" from the
  recheck below.

## November 30, 2026 copy correction

Owner-approved wording (BUILD step 2.2). No card in `src/lib/projects.ts`
lists Go, and the only game project is RiverMind Poker, whose table server is
TypeScript inside its SvelteKit service with bots trained in Python (November
21 review below). The site description (meta, Open Graph, manifest and feed),
the Blog lede, the footer, Home, About and the Games & play summary now say "a
poker table server" instead of "Go and Python game servers", Go is no longer a
primary stack chip on Home, and About no longer lists Alembic. Go stays in
About's language list as the owner's own skill, not a claim about current
projects.

Home's count was rechecked from outside the server on November 30, 2026:
six sites answer 200 with no `noindex` (cfromthegroundup.com,
dunamismax.com, rivermindpoker.com,
vincentsawyer.org, xrayservice.net) and three are
`noindex` previews (daybyword.com, demo.xrayservice.net, fieldcadence.app);
data.xrayservice.net answers 404 with `noindex` and is not a website. Home
now says "seven public websites, three development previews".

## November 27, 2026 change

The owner retired two game projects and took them off the host. Their cards,
their places among the home page's featured cards and their mentions in Home,
About and Projects copy are removed. The Games & play group now holds
RiverMind Poker alone, and the home page features RustDesk remote support,
RiverMind Poker, vincentsawyer.org and
C From The Ground Up. Every other card is unchanged from the review below.

## November 21, 2026 review

Reviewed on `root@ubuntu-vm` after every site moved to the host's web platform
contract: running units and their release revisions (`bin/web-live`),
`/healthz` and page responses through Caddy, the Caddy site files, and each
project's README and BUILD. Where this section differs from the November 20
one below, this one is current.

### Host

Ubuntu 26.04.1 LTS. Caddy 2.11.9, PostgreSQL 18, and Node 26.13.1
(`/opt/node-26`) for every Node service; Node 24 was removed this day. Caddy
serves site files including: dunamismax.com,
vincentsawyer.org,
rivermindpoker.com, cfromthegroundup.com,
xrayservice.net, demo.xrayservice.net, data.xrayservice.net (email images),
daybyword.com and fieldcadence.app. The demo, daybyword.com and
fieldcadence.app answer `noindex`. No site runs in a container and no site
has a rollback: deploys fix forward after a candidate check.

### Changed entries

| Card | Evidence | Public boundary |
| --- | --- | --- |
| RiverMind Poker | `rivermind-poker-web.service` (Node, 127.0.0.1:4320) is the only table server, serving release `58c9c0b`; its README and BUILD (D-14, P4B.8) say the table server, engine and bots run in the SvelteKit Node service with Drizzle on PostgreSQL, and that the Python table server is retired; Python remains for MCCFR training and as the reference the TypeScript engine is checked against; `LICENSE` is GPL-3.0; rivermindpoker.com 200 | As before: play money only, bots always labelled. |
| Field Cadence | Private repo; `fieldcadence.service` active; fieldcadence.app 200 from release `409283b` with `X-Robots-Tag: noindex, nofollow`; the page says it is in development and not yet open to other dealers; BUILD: the Phase 2 shells are deployed, no sign-in mail, the domain model is next | In development, deployed as a preview. Private source; no link on the card. |
| Day by Word | Public repo; `daybyword-web.service` active; daybyword.com 200 from release `8bc9d7d`, noindex; BUILD: the three plans are listed from PostgreSQL 18 and a plan cannot be started yet; no App Store release | In development, not released. |
| C From The Ground Up | 38 lesson files in six `Part` directories; README "Browse all 38 lessons" and AGENTS "38 lessons in six parts" (the README's opening line and the GitHub description still say 35); lessons compile under C17 and again under C23; 174 stars; release `4112094` | Teaching workbook, not an application suite. |

The other ten cards were rechecked against the same sources and left as they
were. Two statements outside the cards are no longer true and were left for
the owner, because Home and About copy is an owner gate: Home says "eight
public websites" (Caddy now serves thirteen site files: nine public
websites, three `noindex` previews and an asset host) and "a Python poker
table server",
and About says RiverMind runs its tables "in Python" and lists Alembic.

## November 20, 2026 review

Reviewed against the MacBook's `~/github` checkouts (README, BUILD and latest
commits), `root@ubuntu-vm` (running systemd services, timers, Docker
containers, Caddy site files, release symlinks) and the public GitHub account.
This is an editorial inventory, not a live health report or a security audit.

### Host

Ubuntu 26.04.1 LTS. Caddy 2.11.9 (`/usr/local/lib/caddy/caddy`), PostgreSQL
18.6, Node 24.22.3 (`/opt/node-runtime`), Go 1.27.4, Docker 29.10, Tailscale,
fail2ban and a Lynis timer. PHP-FPM and MySQL are no longer running, so no
portfolio copy may describe them as current. Caddy serves site files including:
dunamismax.com, vincentsawyer.org,
rivermindpoker.com, xrayservice.net,
demo.xrayservice.net and data.xrayservice.net (email images). The eight public
websites named on the home page are the first eight; the demo is noindex.

A later recheck the same day found twelve site files: the ten above plus
cfromthegroundup.com (the C course site) and daybyword.com, which returned 200
from release `52126aa`. The Day by Word card and its entry below were not
changed in that recheck; describing the web version as released is the owner's call.

Backup timers: dunamismax,
vincentsawyer, rustdesk and the host-wide ubuntu-vm-backup (age-encrypted,
with isolated PostgreSQL and application restore checks). Other timers: status
collector (five minutes), Cloudflare DDNS (five minutes), RustDesk installer
build, disk cleanup.

### Verified entries

| Card | Evidence | Public boundary |
| --- | --- | --- |
| RiverMind Poker | Public GPL repo; `rivermind-poker serve-nl` running behind Caddy; rivermindpoker.com 200 | Play money only, bots always labelled. Credit its open-source origins. |
| vincentsawyer.org | Private repo; `vincentsawyer-web` SvelteKit (adapter-node) release `4de8492`; 200 | Live. Admin and store are not public features; do not describe them. |
| dunamismax.com | This repository; `dunamismax.service` active from SvelteKit release `eeeb06d` (rechecked 2026-11-20); later releases are in BUILD.md | No browser JavaScript. |
| Imaging Services website | Private repo; `imagingservices.service` active; demo `current` and `/healthz` both at release `a176d39`, which includes the SvelteKit port `3958955`; `astro-imagingservices` inactive (rechecked 2026-11-20) | Thirteen pages. Omit the demo link; main site not cut over. |
| Field Cadence | Private repo; Phase S0 foundation built and tested on SvelteKit; no Caddy site | In development, nothing deployed. Private source. |
| Day by Word | Public repo; Swift/SwiftUI app and SvelteKit web workspace; daybyword.com does not resolve | In development, not released. |
| RustDesk remote support | `hbbs`/`hbbr` containers up; installer build and RustDesk backup timers; xrayservice.net 200 from `xrayservice-web.service` (prerendered SvelteKit on 127.0.0.1:4319), release `ed19680`; its stylesheet is a Tailwind CSS 4.3.5 build (rechecked 2026-11-20) | Operation, not authorship, of RustDesk. No keys or direct installer links. |
| Server backup & recovery | Timers above; private ubuntu-vm-backup repo | No repo links, locations, inventory or keys. |
| Dynamic DNS automation | `cloudflare-ddns.timer`, TypeScript updater in the private xrayservice repo | No addresses, zones, tokens or record IDs. |
| MTG Card Bot | Public repo at 5.0.0; `mtg-card-bot` Python service running | No claim of an end-to-end Discord test in this review. |
| C From The Ground Up | Public repo (173 stars, the account's most-starred); `cfromthegroundup.service` (SvelteKit) active from release `a14e994`; cfromthegroundup.com 200 and the GitHub Pages book mirror 200 (rechecked 2026-11-20) | Teaching workbook, not an application suite. |

Not listed: toolworks (server cleanup and deploy helpers), imagingservices_work
(private company office automation, summarized only as Python/QuickBooks
tooling on About), the Redemption Paid in Full site (cPanel-hosted for a
friend's group), and older or private experiments on GitHub with no running
deployment. Add any of them only with fresh evidence and the owner's approval.

## October 17, 2026 review (historical)

Reviewed 2026-10-17 against the server's running services, Docker container
state, Caddy site definitions, scheduled jobs, sibling repository documentation,
and public HTTPS responses. This is a dated editorial inventory, not a live
health report or a security audit.

### Verified work

| Portfolio entry | Evidence | Public boundary |
| --- | --- | --- |
| RustDesk remote support | Both server and relay containers running; xrayservice repository documents the preconfigured Windows client and checksum/signature verification; installer-build and backup timers present with successful last exit statuses; website and download HEAD return 200 | Stephen supplied company-wide usage. Describe deployment and operations of RustDesk, not authorship of the upstream product. Link the support landing page, never embed connection keys or link directly to installers. |
| Server backup & recovery | ubuntu-vm-backup README, daily timer, successful last exit status; site and RustDesk backup jobs also report success | Describe encrypted backups and documented rebuild procedures. Do not publish backup repository links, inventory, keys, locations, or imply a complete recovery drill was performed in this review. |
| Imaging Services website | Private repository README and deployment runbook, separate demo Caddy/PHP-FPM deployment, demo homepage returns 200 | Hosted demo of a twelve-page PHP/MySQL replacement, pending main-domain cutover. Keep source private and omit the demo link from this portfolio. |
| dunamismax.com | This repository, dedicated PHP-FPM/Caddy deployment, public homepage returns 200 | PHP/MySQL portfolio with no JavaScript. Homepage checks describe the existing release, not deployment of this refresh. |
| MTG Card Bot | Running mtg-card-bot systemd service; repository README describes Python, discord.py, httpx, and Scryfall integration | Describe the running bot and documented capabilities. No claim of an end-to-end Discord interaction test during this review. |
| Dynamic DNS automation | xrayservice README and updater documentation, five-minute timer, successful last exit status | PHP CLI and Cloudflare API, with an explicit record allowlist and dry-run mode. No addresses, tokens, or DNS-account details. |

### Host review

The host reports Ubuntu 26.04.1 LTS. Caddy, PHP 8.5 FPM, MySQL, Docker,
containerd, Tailscale, fail2ban, and the MTG bot were running. Caddy has five
site definitions including the portfolio, the
support website, and the Imaging Services demo. All returned HTTP 200
over public HTTPS. These five sites are represented by the portfolio entries
above; xrayservice.net is included in the RustDesk entry.

Scheduled jobs include monitoring, dynamic DNS, application and RustDesk
backups, the host backup, installer rebuilding, disk cleanup, and system
maintenance. Backup exit statuses establish that jobs reported success;
they do not establish restore correctness. Monitoring remains separate from
the static portfolio so a green portfolio label cannot imply current uptime.

Toolworks was removed from the featured inventory because this review found
no local checkout or running deployment establishing it as active on this
server. This is not a claim that its public repository is retired.

The inventory review did not change other sites, services, databases, server
settings, or production releases. The portfolio refresh was deployed as e3f991f. The Astro migration is a separate
release through the locked deploy/cutover.sh; see docs/migration.md.
No uptime, user-count, cost-saving, employment-date,
certification, or compliance claims were inferred from the inventory.

### Updating the portfolio

Recheck runtime state and relevant project documentation before changing a
status or stack. Keep the home and projects summaries aligned with the shared
cards and the expectations in `tests/http.ts`. Preserve project anchors used
by the experience links. Update this inventory when the demo launches or a
service is retired.

The Astro migration updates only this application’s stack card to match its new
runtime. Other project descriptions above remain a dated editorial inventory.


### October 22 migration verification

All sites now use Astro and strict TypeScript. Portfolio,
Imaging Services demo and status use PostgreSQL with separate runtime roles.
Hodie and XrayService serve static output through Caddy. Status and Cloudflare
DDNS use TypeScript; the bot remains Python. Public stack descriptions reflect
these verified project handoffs; the company demo remains unlaunched and private.
The October 17 review above is historical evidence, not the current stack.
