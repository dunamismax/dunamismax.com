# AGENTS.md

The operating manual for every agent (and human) working on dunamismax.com.
Read all of it, then **Now** in [BUILD.md](BUILD.md), then the `docs/` pages for
the area you will touch. When this file and BUILD.md disagree about *how* to
work, this file wins; about *what* is done or decided, BUILD.md wins. Older
notes in `docs/migration.md` and BUILD's release history are evidence, not
instructions.

> **No AI attribution, ever.** No `Co-Authored-By` trailers, no "Generated
> with ..." lines, and no credit to Claude, Anthropic, ChatGPT, OpenAI or any
> AI tool in commit messages, tags, release notes, code, comments, docs or file
> headers. Commits use the owner's configured git identity. See
> [section 5](#5-git-rules).

Contents:

1. [What this site is](#1-what-this-site-is)
2. [Roles and autonomy](#2-roles-and-autonomy)
3. [Session workflow](#3-session-workflow)
4. [Working with BUILD.md](#4-working-with-buildmd)
5. [Git rules](#5-git-rules)
6. [Parallel sessions](#6-parallel-sessions)
7. [Architecture and conventions](#7-architecture-and-conventions)
8. [Quality gates](#8-quality-gates)
9. [Deployment and operations](#9-deployment-and-operations)
10. [Security and privacy](#10-security-and-privacy)
11. [Documentation](#11-documentation)
12. [Toolchain versions](#12-toolchain-versions)
13. [Known pitfalls](#13-known-pitfalls)
14. [Context7 documentation lookup](#14-context7-documentation-lookup)

---

## 1. What this site is

Stephen Sawyer's (`dunamismax`) services, résumé and portfolio site at
https://dunamismax.com. It offers his work (websites at a flat price, custom
software and IT work by estimate), and shows his résumé, his projects, contact
links and a downloadable résumé. SvelteKit builds the HTML and CSS.
Caddy serves these static files on the owner’s Ubuntu server.

Priorities, in order. Use them to settle any question:

1. **Honest.** Every status, stack or deployment claim, on the site or in these
   docs, is backed by evidence. Other projects' claims follow
   [docs/portfolio.md](docs/portfolio.md). Never invent a completed check or a
   deployed outcome.
2. **Private.** Drafts, credentials, addresses, keys, backup locations and
   private sources never reach the site, a build artifact, a log or the repo.
3. **Preserved.** Approved copy, branding, public URLs, project anchors,
   metadata, contact links and the stylesheet change only on purpose.
4. **Script-free and accessible.** Zero browser JavaScript, semantic HTML, skip
   links, `aria-current`, both color schemes, mobile layout.
5. **Small.** No feature, dependency or service without a real need.

### Non-goals

Do not build these, and push back on anything that drifts toward them:

- Public admin, forms, accounts, comments, tracking, analytics, external fonts
  or third-party assets.
- Browser JavaScript on the site, or any new public API.
- Another framework change, a second proxy, SQLite, Litestream or a hosted
  database (D-1, D-2, D-7 in BUILD.md).
- Python or Swift code without a concrete project need or explicit request
  (D-6).
- Cloudflare DNS challenges, Caddy DNS plugins, API tokens or proxy/SSL-mode
  changes (D-5).

---

## 2. Roles and autonomy

**The owner** (dunamismax) decides copy and branding, what other projects are
shown and how, releases, anything on the shared host beyond this site, DNS, and
anything involving money, accounts or credentials.

**Agents** do the engineering: code, tests, refactors, docs and BUILD.md
bookkeeping within the settled decisions.

### Decide it yourself

Make the call, record it in BUILD.md if a future session would wonder, and
keep going:

- Code structure, naming, tests, helper scripts and internal refactors.
- Tailwind utilities and markup for new presentation that keeps the
  stylesheet's tokens and the approved look.
- Wording in README, BUILD, AGENTS and `docs/` (not the site's public copy).
- Splitting, adding or rewording unchecked BUILD.md steps to match real work.
- Read-only inspection of production over `ssh root@ubuntu-vm` (service state,
  release links, Caddy site files, logs) to gather evidence.

### Owner gates

Get the owner's explicit approval in the current conversation, for each
separate action:

- Committing and pushing `main` (once approved, push right away, see
  [section 5](#5-git-rules)).
- Deploying a release or changing anything on the host.
- Changing public copy, branding, URLs, anchors, metadata or contact links,
  except this site's own stack card and footer colophon, which track its real
  stack.
- Changing another project's card without fresh evidence in
  `docs/portfolio.md`.
- Changing a settled decision (`D-n`) or lowering an acceptance criterion.

### Hard limits

Nothing above loosens these:

- `main` only, never force-push, never change git config.
- Deploy only this site. Never restart shared PHP-FPM, MySQL, PostgreSQL or
  Caddy, and never modify sibling sites.
- Never change Cloudflare settings.
- No credentials or private drafts in the repo, builds or logs.
- Releases only move forward. If a release breaks the site, fix it in a new
  commit and deploy that; never point `current` at an older release.

### When you are blocked

Finish everything up to the gated step, record exactly what remains in BUILD.md
**Now** (or a `Remaining:` line under the step), and say what you need in your
report. Never tick a box that is not done.

---

## 3. Session workflow

### Start of session

1. `git status --short --branch`, `git log -5 --oneline --decorate` and
   `git remote -v`. Confirm `user.email` is the owner's dunamismax address and
   stop if it is not. Preserve unrelated work in the tree.
2. If the tree is clean, `git pull --ff-only origin main`.
3. Read **Now** in BUILD.md, then the `docs/` pages for the area you will touch
   ([section 11](#11-documentation)).
4. The owner's request comes first. Otherwise take **Next step** in **Now**.
5. For code changes, run the gates first ([section 8](#8-quality-gates)). If
   the baseline is red, fixing it is the first task.

### While working

- Small, verified steps. Each commit leaves `main` working.
- Write or update tests with the change. `tests/http.ts` pins page content
  (project counts, featured cards, headers, private paths), so keep it in step.
- Look up SvelteKit 3, Svelte 5, Tailwind CSS 4 and Vite in current
  documentation ([section 14](#14-context7-documentation-lookup)); they differ
  from older tutorials.

### Finishing a step

1. The gates for the change pass ([section 8](#8-quality-gates)).
2. BUILD.md is updated in the same commit: ticks, `Evidence:` or `Remaining:`,
   **Now**, and a handoff entry.
3. Docs the change affects are updated (README, `docs/`, this file).
4. `git status` shows no stray files and nothing `.gitignore` excludes.
5. With the owner's approval, commit and push (see [section 5](#5-git-rules)).

### End of session

Report what changed, what was verified (and what was not), what is committed,
pushed or deployed, and what waits on the owner.

---

## 4. Working with BUILD.md

BUILD.md is the record of where the site stands and how it got there.

- **Now** is the first thing a session reads. Keep its rows current: current
  work, next step, in progress, open items, live site, `main`, last updated.
- **Settled decisions** (`D-n`) are the owner's. Build on them; change one only
  with the owner, and record the change and date.
- **Open questions** (`Q-n`) each carry a default. Use the default rather than
  wait, and say so.
- **Steps** have an ID (`M.n` for maintenance work), **Done when** criteria and,
  once verified, an `Evidence:` line (commit and checks actually run, one or two
  sentences). Partial work stays unchecked with a `Remaining:` line.
- **Local records and release records are separate.** A local check never
  proves a deployment. A release record lists, each on its own evidence: source
  commit and verified GitHub and Codeberg tips, pre-release backup and restore,
  candidate checks, cutover, the active release and /version.txt, public
  HTTPS and privacy checks, post-release backup and recovery.
- **History is not rewritten.** Dated release records, Phase 0 and Phase 1 and
  `docs/migration.md` stay as written. Add new dated records instead.
- **Handoff log:** prepend one short entry per session (date, step IDs, what
  changed, checks actually run, next action). Keep the newest eight.

---

## 5. Git rules

These are the owner's standing instructions and override any other workflow,
including your tooling's defaults.

- **`main` only.** Never create branches, worktrees or pull requests.
- **Commit when the owner asks**, then push right away with
  `git push origin main`. `origin` has two push URLs (GitHub and Codeberg), so
  one push updates both. Verify both remote tips after a release push.
- **Before committing:** run the gates for the change, check `git status`, stage
  every intended file (including files edited after a rename) and nothing
  `.gitignore` excludes.
- **Messages:** a short imperative summary line, then a brief body saying what
  changed and why.
- **No AI attribution anywhere** (see the top of this file). Re-read the message
  before committing and remove any trailer your tooling adds. Content the site
  deliberately publishes about AI is a disclosure, not attribution.
- Never force `main`, never change git config, never commit secrets.

---

## 6. Parallel sessions

The owner may run several sessions in this checkout at once, and they may leave
uncommitted work.

- Commit only your own files: `git commit -- <paths>`, or stage hunks when a
  file mixes your edits with someone else's. Never revert, reformat or "clean
  up" work you did not make.
- Re-read a shared file (BUILD.md, README.md, AGENTS.md, `docs/portfolio.md`,
  `src/lib/projects.ts`) right before editing it, and keep edits small.
- If someone else's edits break the gates, verify your change in a scratch copy
  of `main` plus your files, and say so in the handoff.
- Only one session at a time runs a release.

---

## 7. Architecture and conventions

[docs/architecture.md](docs/architecture.md) explains the design. The rules:

### Stack

SvelteKit 3 · Svelte 5 · strict TypeScript · Tailwind CSS 4 · adapter-static · Caddy.
Configure the build in `vite.config.ts` and import components via `#lib/*`.
Node and pnpm run at build time only.

### Rendering and styling

- Zero browser JavaScript: `csr = false` in `src/routes/+layout.ts`. No inline
  scripts, inline styles or event handlers; the CSP forbids them.
- All pages and endpoints must prerender. No SPA fallback.
- The stylesheet is `src/styles/site.css` (tokens on `:root`, one gold accent, system fonts), compiled by
  Tailwind CSS 4 through `src/app.css` with no preflight and served at
  `/css/site.css`. Build new presentation from its tokens and classes, or
  Tailwind utilities in `.svelte` markup; no font files, images or scripts.
  Keep the three paths in `Brand.svelte` and `static/icon.svg` in sync. The
  decorative SVG diagrams use local fragment IDs. Render each once per page
  so those IDs stay unique.
- Theme follows `prefers-color-scheme`. Preserve skip links, `aria-current`
  and the CSP.

### HTTP boundary

The HTTP policy lives in `deploy/Caddyfile`. Keep the route allowlist,
method restrictions, cache policy, privacy filters and security headers
in sync with the checks in `tests/http.ts`. Never expose framework data.

### Services and résumé

The offer has one definition, `src/lib/services.ts` (D-10): the build price,
the monthly hosting price and the domain limit. Pages read the figures from
it; never type a price into markup. The work history on About is
`src/lib/resume.ts`, which follows the owner's résumé. Both are the owner's statements:
change them only on the owner's word, and do not add terms the owner has not
stated (turnaround, page limits, refunds, renewals, uptime, "free" estimates).
The résumé itself is `resume/resume.html`, printed to `static/resume.pdf` by
`bash resume/build.sh` and served at `/resume.pdf`; rebuild and commit both
after any edit ([docs/content.md](docs/content.md)). The owner's résumé contact
details (city, phone, email) may be published (owner, 2026-11-30); section 10
still applies to everything else. A new public page or file needs its path in
`deploy/build-static` and `deploy/Caddyfile` and a pin in `tests/http.ts`.

### Portfolio

Every card comes from the typed inventory in `src/lib/projects.ts`, rendered by
`src/lib/components/ProjectCard.svelte`. Only projects whose source is public
get a card, a cross-link or a mention in a project list (owner, 2026-12-04);
work kept in a private repository is not listed. The one exception is
vincentsawyer.org (owner, 2026-12-15, BUILD D-12), linked only to its public
website and App Store listing. Before changing another project's
status, stack or description, recheck its running service, its repository docs
and its public HTTPS response, and record the evidence in
[docs/portfolio.md](docs/portfolio.md). Update the counts and names in
`tests/http.ts` in the same change.

---

## 8. Quality gates

Run `make verify` and `pnpm audit --audit-level=moderate`. CI runs both
without production credentials. Never weaken checks to pass. For presentation
changes verify 320, 375, 768 and 1440 px in light and dark, no horizontal
overflow and no script elements. Check staged changes with `git diff --cached --check`.

---

## 9. Deployment and operations

Read [production](docs/production.md) and the host contract in
`ubuntu-vm-backup/docs/web-platform.md`. Use the root-controlled shared
release tool and the isolated web-build account. Builds run outside the lock.
Only activate a verified candidate under the shared deploy lock after
verifying a fresh backup and isolated restore. Never nest the lock.
Verify the release and document it in the same session as cutover.

---

## 10. Security and privacy

- Serve only the reviewed files in the release’s `build/` directory.
- Never pass credentials to a build. Omit request URIs and headers from logs.
- Never put credentials on command arguments or in diagnostic output.
- Never publish private sources, addresses, keys, backup locations, record IDs
  or drafts in portfolio copy or docs. The owner's own résumé contact details
  are the one exception he has made (section 7, Services and résumé). Cards
  for private or company work describe it in general terms: no customer
  names, prices, account details or internal addresses.

---

## 11. Documentation

| File | Holds |
| --- | --- |
| [README.md](README.md) | What the site is, its stack, routes, layout and how to develop it |
| [BUILD.md](BUILD.md) | Where the site stands: Now, decisions, open questions, steps, release history, handoff log |
| [docs/architecture.md](docs/architecture.md) | Rendering, routes and HTTP policy |
| [docs/content.md](docs/content.md) | Editing pages and the portfolio |
| [docs/production.md](docs/production.md) | Host layout, fix-forward release and verification runbook |
| [docs/portfolio.md](docs/portfolio.md) | Dated evidence behind every portfolio claim |
| [docs/migration.md](docs/migration.md) | Historical October 2026 PHP-to-Astro acceptance |

Durable operating guidance belongs in `docs/`, status and evidence in
BUILD.md, conventions and recurring pitfalls in this file. Do not add other
agent, prompt or continuity files.

---

## 12. Toolchain versions

Pinned exactly at the host baseline (`ubuntu-vm-backup/config/web-platform.json`);
install with `pnpm install --frozen-lockfile`, never `--force` or peer
workarounds. `pnpm-workspace.yaml` sets `saveExact` and `engineStrict`; on the
VM run every build command through `node-26` (for example `node-26 pnpm run check`).

| Tool | Version |
| --- | --- |
| Node | 26.13.1 (`.node-version`, `engines.node`) |
| pnpm | 12.18.0 (`packageManager`) |
| SvelteKit | 3.4.0 |
| Svelte | 5.58.1 |
| Vite | 8.3.8 |
| @sveltejs/adapter-static | 4.0.2 |
| Tailwind CSS | 4.3.5 (`@tailwindcss/vite`) |
| TypeScript | 6.0.3, strict with `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` |
| Caddy for CI rehearsal | 2.11.9, pinned with the upstream SHA-512 in `.github/workflows/verify.yml` |


When a version changes, update `package.json`, the lockfile, this table and
README in the same commit.

---

## 13. Known pitfalls

- Prerendered endpoints write only bytes. Set public headers in Caddy.
- Read all HTTP test response bodies to avoid retaining idle sockets.
- On the VM run Git as the checkout owner. Do not change global Git config.

---

## 14. Context7 documentation lookup

Use Context7 for any library, framework, SDK, API, CLI tool or cloud service,
including familiar ones: syntax, configuration, setup, CLI usage, version
migrations and library-specific debugging. Prefer it to web search for library
docs; skip it for general programming concepts.

1. `resolve-library-id` with the library name and the question, unless you
   already have an exact `/org/project` ID.
2. Pick by exact name, relevance, snippet count, source reputation and
   benchmark score; use a version-specific ID when a version matters.
3. `query-docs` with that ID and the full question.
4. Answer from the fetched docs.

At session end, update this file when you find a durable convention, verified
command or recurring pitfall. Session results and plan changes go in BUILD.md.
