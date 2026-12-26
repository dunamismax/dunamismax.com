# BUILD.md

Where dunamismax.com stands, what is decided, what is next, and the evidence
for every release. Start with **Now**. [AGENTS.md](AGENTS.md) says how to work;
this file records what is done.

## Now

| | |
| --- | --- |
| **Current work** | M.14 · Standalone static portfolio approved December 26, 2026. |
| **Next step** | Host operator to verify the candidate and record the release and recovery evidence. |
| **In progress** | Host rollout is tracked separately from local verification. |
| **Open items** | Owner review of service terms (3.4) and optional link-preview artwork (2.14). |
| **Live site** | Last recorded release at this handoff was `c8a64d1`. Verify the current link on the host. |
| **main** | M.14 at `1ea9059` plus the M.16 CI fix. |
| **Last updated** | 2026-12-26 |

## Settled decisions

The owner's December 26 static portfolio request supersedes the former runtime
and publishing requirements in D-1, D-2, D-4 and D-5. The remaining decisions
still apply. The full earlier tracker is available at `5155262` in Git.

| ID | Decision |
| --- | --- |
| D-1 | Keep SvelteKit 3, Svelte 5, TypeScript and Tailwind CSS 4. Build with adapter-static. |
| D-2, D-4 | The blog is permanently retired. No database, publishing commands, feeds or post routes. Retired links return 410. |
| D-3 | **Script-free site:** zero browser JavaScript (`csr = false`), semantic HTML, the preserved stylesheet compiled by Tailwind CSS 4 without preflight, the existing CSP. **Amended by the owner, 2026-11-30:** the stylesheet and page layouts were redesigned on purpose (Phase 3). It is still one hand-written sheet, `src/styles/site.css`, compiled without preflight; still no script, font file, image or third-party asset; the CSP is unchanged. |
| D-5 | Use the owner's Ubuntu server, shared Caddy with automatic HTTPS, immutable static releases and locked fix-forward activation. Leave DNS under owner control. |
| D-6 | **Python and Swift** only for a real project need or explicit request. Existing TypeScript operator tools stay TypeScript; no native app is planned. |
| D-7 | **Superseded:** the Next.js rewrite and the SQLite plan do not apply. |
| D-8 | **No public writes:** no admin, forms, accounts, tracking or new public API. |
| D-9 | **Releases** need the owner's authorization each time, and a fresh verified host backup before cutover. |
| D-10 | **Services and pricing** (owner, 2026-11-30; updated by the owner, 2026-12-11): the site offers the owner's work. A website is **$250** (raised from $100 on 2026-12-11) to design and build, which covers the initial site, the customer's feedback and tweaks until it is how they want it; then **$10 a month** for hosting on the owner's server and the domain name (when it is available and costs **$15 or less**). Development work of any other kind is offered by estimate. `src/lib/services.ts` is the one definition. The site stays without forms or accounts (D-8): enquiries go to the owner's email. |
| D-11 | **Résumé and personal details** (owner, 2026-11-30): the owner's résumé is published on the site as a PDF (`/resume.pdf`), and his résumé contact details (city, phone number, email address) and his side business may appear there and on About: "I'm a public person when it comes to things like this". Security practices, credentials, server addresses, backup locations and private communications stay private as before. |
| D-12 | **vincentsawyer.org is listed** (owner, 2026-12-15): an exception to the public-source rule of 2026-12-04. His father's ministry site is highlighted in the portfolio, on Home, on About and in the résumé, linked only to `https://vincentsawyer.org` and its App Store listing, because its GitHub and Codeberg repositories are private. Never link to its source. Every other private repository stays unlisted. |

## Open questions

- Q-2 retains historical recovery material unless the owner decides otherwise.
- Q-3 and steps 2.13, 2.15 and 2.16 closed with M.14. Q-4 and 2.17 stay
  deferred. There is no sitemap and adding a public URL requires owner approval.
- 2.14 needs approved 1200×630 artwork and preview metadata. Verify the
  final asset, headers, content pages and error exclusions before release.
- 3.4 leaves hosting guarantees, renewal terms, page limits, estimate terms
  and timelines to the owner. Keep the existing D-10 terms in the meantime.

## Steps

- [x] **M.14 · Build the five-page portfolio as static files.** Done when
  the build and Caddy rehearsal preserve the five pages, project anchors,
  contact links, pricing, résumé, metadata, header policy and www redirect.
  - Evidence on December 26, 2026. Baseline and new `make verify` passed.
    The new suite passed four unit tests and 445 HTTP checks, including
    retired URLs, private paths, methods and cache policy. The release contains
    12 public files, including a byte-identical résumé. The redirect and
    synthetic access log tests passed. The dependency audit was clean.
    Chromium verified six views at 320, 375, 768 and 1440 px in light and dark
    with no overflow or browser scripts. Pricing and project deep links and
    native FAQ controls worked.
- [ ] **M.15 · Record host activation.** Verify both mirror tips, fresh backup
  and restore, complete candidate and live probes, public HTTP checks, old
  service retirement, monitoring and post-release recovery. Local tests alone
  cannot establish any production result.
- [x] **M.16 · Pin the CI rehearsal binary.** Ubuntu 24.04 provided Caddy
  2.6.2 in run `52010337324`. It rejected `persist_config off` before the
  suite started. Keep that setting and install the same Caddy 2.11.9 release
  used locally in a runner-only directory.
  - Evidence on December 26, 2026. Verified the Linux archive SHA-512,
    extracted the executable with the workflow commands and passed local
    `make verify` (445 HTTP checks) and `pnpm audit --audit-level=moderate`.

## Handoff log

December 26, 2026 · M.16 pins Caddy for CI. Check the next Verify run.
Production files and tests are unchanged.

December 26, 2026 · M.14 replaces the dynamic site with static files served
by Caddy. The HTTP client now drains response bodies so the rehearsal exits
cleanly. See the checks above and [production](docs/production.md) for M.15.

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
