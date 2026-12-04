# Portfolio evidence

The site's portfolio is the typed inventory in `src/lib/projects.ts`. Recheck
a project's running service, its repository documentation and its public
HTTPS response before changing a status, stack or description, and record the
evidence here. Sections below are dated; older ones are history, not the
current state.

## December 4, 2026 change: public repositories only

The owner asked that the site list only the projects whose repositories are
public, and gave the list of his eleven public GitHub repositories:
`daybyword`, `rivermind-poker`, `dunamismax.com`, `dunamismax`,
`status.dunamismax`, `fileferry`, `feltprep`, `hollerkey`,
`c-from-the-ground-up`, `mtg-card-bot` and `go-web-server`. Visibility was
confirmed the same day with `gh repo list dunamismax`.

- **Removed (private source):** the cards for vincentsawyer.org, Grace &
  Footnotes, Redemption Paid in Full, the Imaging Services website, RustDesk
  remote support, Imaging Services office automation, Server backup & recovery
  and Dynamic DNS automation, with their anchors and every cross-link to them
  from About and Services.
- **Kept (public source), ten cards:** FeltPrep, RiverMind Poker, Day by Word,
  HollerKey, FileFerry, dunamismax.com, Dunamis Status, MTG Card Bot, C From The
  Ground Up and go-web-server. Their statuses, stacks and descriptions are
  unchanged. The profile repository `dunamismax` has no card.
- **Groups:** three instead of five. `group-games` and `group-developer-tools`
  are unchanged; `group-apps` ("Apps & websites") now holds Day by Word,
  HollerKey, FileFerry, dunamismax.com and Dunamis Status. `group-in-development`
  and `group-infrastructure` are gone; About links to `#fileferry` and `#status`
  instead.
- **Home:** the six featured cards are FeltPrep, HollerKey, RiverMind Poker, Day
  by Word, FileFerry and C From The Ground Up. No card carries the accent
  border.
- **Résumé** (owner's approval, same day): Selected Projects no longer names
  vincentsawyer.org, redemptionpaidinfull.org or graceandfootnotes.com. The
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

## December 3, 2026 review: FeltPrep, FileFerry, v1.0.0 releases, Rust stack, and counts

Reviewed on December 3, 2026 against every repository in `~/github`, public
HTTPS responses and headers, and `root@ubuntu-vm` (21 active services, 0
failed units, 15 Caddy site fragments, 26 DDNS A records across 11 zones, and
updated `ubuntu-vm-backup` and `status.dunamismax.com`).

- **FeltPrep** (`feltprep`, public, MIT): added to `group-games` ("Games &
  poker") and Home's six featured cards. `https://feltprep.com/` and `/healthz`
  answer 200 with no `noindex` (`feltprep-api.service` active on loopback
  4326). `v1.0.0` released on December 3, 2026 (`b4e73a9`) with native
  multi-threaded Rust DCFR/CFR+/PCFR+ solver, measured best-response
  exploitability and tournament ICM NashConv, Svelte 5 studio, `.fpsol`
  archives in PostgreSQL 18, and a Docker Compose self-hosting kit.
- **FileFerry** (`fileferry`, public, MIT): added to `group-in-development`
  ("Apps in development"). `https://fileferry.app/` and `/healthz` answer 200
  with no `noindex` (`fileferry-web.service` active on loopback 4327,
  `status: ok`, `database: ok`, `storage: ok`). Phase 0, Phase 1, and Phase 2
  (`e66df14`) are live; active development continues toward `v1.0.0`.
- **HollerKey** (`hollerkey`, public, GPL-3.0): updated from placeholder / in
  development to **Live** (`v1.0.0`) and moved to `group-apps` ("Websites &
  web apps") and Home's featured cards, preserving `#hollerkey`.
  `https://hollerkey.com/` and `/healthz` answer 200 (`hollerkey-web` +
  `hollerkey-voice` active). Live web console with Walkie-Talkie, Direct/Group
  Calls, and Moderated Group Meetings over SFrame (RFC 9605) + MLS (RFC 9420)
  + mediasoup, 60-second Docker self-hosting kit, and invite-only iOS
  TestFlight (Build 5, SwiftUI + Rust `mls-rs`/`str0m`).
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
- **Site & DNS counts**: on `ubuntu-vm`, ten public websites answer 200 with
  no `noindex` (`cfromthegroundup.com`, `dunamismax.com`, `feltprep.com`,
  `fileferry.app`, `graceandfootnotes.com`, `hollerkey.com`,
  `rivermindpoker.com`, `status.dunamismax.com`, `vincentsawyer.org`,
  `xrayservice.net`) and three are `noindex` previews (`daybyword.com`,
  `demo.xrayservice.net`, `fieldcadence.app`), plus two internal/asset
  subdomains (`data.xrayservice.net`, `qbo.xrayservice.net`). DDNS manages 26
  A records across 11 zones (`a0faf67`). GitHub stars: C From The Ground Up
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
  hosting, not on the owner's server, and the card says so. It takes Dunamis
  Status's place among Home's six featured cards as the client website.
- **HollerKey** (`hollerkey`, public): https://hollerkey.com answers 200 with no
  `noindex`, from `hollerkey-web.service` on the host. Its README says Phase 0
  is done, the site is a placeholder and "nobody can talk on it yet", and that
  it ports RiverMind Poker's SFrame-under-MLS table voice. The card says in
  development and repeats those limits.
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
- **Site count**: from outside the server, eight sites answer 200 with no
  `noindex` (cfromthegroundup.com, dunamismax.com, graceandfootnotes.com,
  hollerkey.com, rivermindpoker.com, status.dunamismax.com, vincentsawyer.org,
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
  Caddy issues certificates for every site, Dunamis Status checks website
  health every five minutes, and the nightly age-encrypted host backup
  archives every site. They are written as what a hosted customer site would
  get; no customer site is cited as evidence, and the owner should confirm
  them before release (BUILD 3.4).
- **Examples** on Services link only to existing cards (Dunamis Status, the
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
seven sites answer 200 with no `noindex` (cfromthegroundup.com,
dunamismax.com, graceandfootnotes.com, rivermindpoker.com,
status.dunamismax.com, vincentsawyer.org, xrayservice.net) and three are
`noindex` previews (daybyword.com, demo.xrayservice.net, fieldcadence.app);
data.xrayservice.net answers 404 with `noindex` and is not a website. Home
now says "seven public websites, three development previews".

## November 27, 2026 change

The owner retired two game projects and took them off the host. Their cards,
their places among the home page's featured cards and their mentions in Home,
About and Projects copy are removed. The Games & play group now holds
RiverMind Poker alone, and the home page features RustDesk remote support,
RiverMind Poker, vincentsawyer.org, Grace & Footnotes, Dunamis Status and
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
serves thirteen site files, two of them since retired: dunamismax.com,
graceandfootnotes.com, status.dunamismax.com, vincentsawyer.org,
rivermindpoker.com, cfromthegroundup.com,
xrayservice.net, demo.xrayservice.net, data.xrayservice.net (email images),
daybyword.com and fieldcadence.app. The demo, daybyword.com and
fieldcadence.app answer `noindex`. No site runs in a container and no site
has a rollback: deploys fix forward after a candidate check.

### Changed entries

| Card | Evidence | Public boundary |
| --- | --- | --- |
| RiverMind Poker | `rivermind-poker-web.service` (Node, 127.0.0.1:4320) is the only table server, serving release `58c9c0b`; its README and BUILD (D-14, P4B.8) say the table server, engine and bots run in the SvelteKit Node service with Drizzle on PostgreSQL, and that the Python table server is retired; Python remains for MCCFR training and as the reference the TypeScript engine is checked against; `LICENSE` is GPL-3.0; rivermindpoker.com 200 | As before: play money only, bots always labelled. |
| Grace & Footnotes | Every page carries one script, `/assets/js/theme.js` (2.6 kB, the theme switch); its README says every page reads fully without JavaScript and that this is the only browser script; release `6e4bb2e` | Do not claim zero JavaScript for it. |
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
portfolio copy may describe them as current. Caddy serves ten site files, two of them since retired:
dunamismax.com, graceandfootnotes.com, status.dunamismax.com, vincentsawyer.org,
rivermindpoker.com, xrayservice.net,
demo.xrayservice.net and data.xrayservice.net (email images). The eight public
websites named on the home page are the first eight; the demo is noindex.

A later recheck the same day found twelve site files: the ten above plus
cfromthegroundup.com (the C course site) and daybyword.com, which returned 200
from release `52126aa`. The Day by Word card and its entry below were not
changed in that recheck; describing the web version as released is the owner's call.

Backup timers: dunamismax, graceandfootnotes, status-dunamismax,
vincentsawyer, rustdesk and the host-wide ubuntu-vm-backup (age-encrypted,
with isolated PostgreSQL and application restore checks). Other timers: status
collector (five minutes), Cloudflare DDNS (five minutes), RustDesk installer
build, disk cleanup.

### Verified entries

| Card | Evidence | Public boundary |
| --- | --- | --- |
| RiverMind Poker | Public GPL repo; `rivermind-poker serve-nl` running behind Caddy; rivermindpoker.com 200 | Play money only, bots always labelled. Credit its open-source origins. |
| vincentsawyer.org | Private repo; `vincentsawyer-web` SvelteKit (adapter-node) release `4de8492`; 200 | Live. Admin and store are not public features; do not describe them. |
| Grace & Footnotes | Private repo; SvelteKit release `1a17b1e` running; 200 | Personal Christian writing site. |
| dunamismax.com | This repository; `dunamismax.service` active from SvelteKit release `eeeb06d` (rechecked 2026-11-20); later releases are in BUILD.md | No browser JavaScript. |
| Imaging Services website | Private repo; `imagingservices.service` active; demo `current` and `/healthz` both at release `a176d39`, which includes the SvelteKit port `3958955`; `astro-imagingservices` inactive (rechecked 2026-11-20) | Thirteen pages. Omit the demo link; main site not cut over. |
| Field Cadence | Private repo; Phase S0 foundation built and tested on SvelteKit; no Caddy site | In development, nothing deployed. Private source. |
| Day by Word | Public repo; Swift/SwiftUI app and SvelteKit web workspace; daybyword.com does not resolve | In development, not released. |
| RustDesk remote support | `hbbs`/`hbbr` containers up; installer build and RustDesk backup timers; xrayservice.net 200 from `xrayservice-web.service` (prerendered SvelteKit on 127.0.0.1:4319), release `ed19680`; its stylesheet is a Tailwind CSS 4.3.5 build (rechecked 2026-11-20) | Operation, not authorship, of RustDesk. No keys or direct installer links. |
| Dunamis Status | Public repo; SvelteKit release `8c72b37`; collector timer | Portfolio is not an uptime feed. |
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
| Dunamis Status | PHP-FPM/Caddy deployment, active collector timer, status repository README, public homepage returns 200 | PHP/MySQL monitoring with a separate collector and read-only web identity. Link only public status and existing public source. |
| Server backup & recovery | ubuntu-vm-backup README, daily timer, successful last exit status; site and RustDesk backup jobs also report success | Describe encrypted backups and documented rebuild procedures. Do not publish backup repository links, inventory, keys, locations, or imply a complete recovery drill was performed in this review. |
| Grace & Footnotes | Repository README, dedicated PHP-FPM/Caddy deployment, public homepage returns 200 | Personal Christian publishing website. Link the public site; do not copy private drafts or personal background into the portfolio. |
| Imaging Services website | Private repository README and deployment runbook, separate demo Caddy/PHP-FPM deployment, demo homepage returns 200 | Hosted demo of a twelve-page PHP/MySQL replacement, pending main-domain cutover. Keep source private and omit the demo link from this portfolio. |
| dunamismax.com | This repository, dedicated PHP-FPM/Caddy deployment, public homepage returns 200 | PHP/MySQL portfolio with no JavaScript. Homepage checks describe the existing release, not deployment of this refresh. |
| MTG Card Bot | Running mtg-card-bot systemd service; repository README describes Python, discord.py, httpx, and Scryfall integration | Describe the running bot and documented capabilities. No claim of an end-to-end Discord interaction test during this review. |
| Dynamic DNS automation | xrayservice README and updater documentation, five-minute timer, successful last exit status | PHP CLI and Cloudflare API, with an explicit record allowlist and dry-run mode. No addresses, tokens, or DNS-account details. |

### Host review

The host reports Ubuntu 26.04.1 LTS. Caddy, PHP 8.5 FPM, MySQL, Docker,
containerd, Tailscale, fail2ban, and the MTG bot were running. Caddy has five
site definitions: the portfolio, Grace & Footnotes, Dunamis Status, the
support website, and the Imaging Services demo. All five returned HTTP 200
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

All six sites now use Astro and strict TypeScript. Portfolio, Grace & Footnotes,
Imaging Services demo and status use PostgreSQL with separate runtime roles.
Hodie and XrayService serve static output through Caddy. Status and Cloudflare
DDNS use TypeScript; the bot remains Python. Public stack descriptions reflect
these verified project handoffs; the company demo remains unlaunched and private.
The October 17 review above is historical evidence, not the current stack.
