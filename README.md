# dunamismax.com

**Stephen Sawyer's site: his services and pricing, résumé, portfolio, contact
links and a plain-text blog.** It is server-rendered SvelteKit with no browser JavaScript,
reads published posts from PostgreSQL, and is self-hosted behind Caddy.

| | |
| --- | --- |
| **Website** | [dunamismax.com](https://dunamismax.com) |
| **Status** | Live; see **Now** in [BUILD.md](BUILD.md) |
| **Source** | [GitHub](https://github.com/dunamismax/dunamismax.com) · [Codeberg](https://codeberg.org/dunamismax/dunamismax.com) |

## What's on the site

- **Home**: the offer (a website for $250 to build and $10 a month for hosting
  and a domain name of $15 or less), the three kinds of work, how a
  website job goes, six featured projects (highlighting OwnRMM) and the latest post.
- **Services**: the website package, custom projects and self-hosting or IT
  work by estimate, and short answers to common questions. The figures have
  one definition, `src/lib/services.ts` (BUILD.md D-10).
- **Work** (`/projects`): eight projects in four groups (systems and
  infrastructure, games and poker, apps and websites, and courses, bots and
  templates), each with a stable anchor. Only
  projects whose source is public on GitHub are listed. Every claim is checked against
  the project's running service and repository; the evidence is in
  [docs/portfolio.md](docs/portfolio.md).
- **About**, a résumé: work history (`src/lib/resume.ts`), what Stephen builds
  and runs, skills and working approach, with the full résumé to download as
  a PDF (`/resume.pdf`, built from `resume/resume.html`).
- **Contact**: email first, with what to include when asking for a price.
- **Blog** and an **RSS feed** of plain-text posts. Drafts and scheduled posts
  stay private until the database clock says they are due.

No scripts, external fonts, analytics, forms, accounts or third-party assets.
The theme follows the reader's light or dark preference.

## Stack

**SvelteKit 3 · Svelte 5 · TypeScript · Tailwind CSS 4 · PostgreSQL 18 +
Drizzle ORM · Node (adapter-node) · Caddy**

| Layer | Choice |
| --- | --- |
| Framework | SvelteKit 3.4.0 and Svelte 5.58.1 on Vite 8.3.8, configured in `vite.config.ts`; `csr = false`, so pages ship no JavaScript |
| Language | TypeScript 6.0.3, strict, with `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` |
| Styling | The hand-written stylesheet (`src/styles/site.css`, system fonts, navy and warm paper palettes, gold accents and inline SVG diagrams), compiled by Tailwind CSS 4.3.5 without preflight and served at `/css/site.css` |
| Data | PostgreSQL 18 through Drizzle ORM 0.45.4 (node-postgres); reviewed SQL migrations in `drizzle/` |
| Server | `@sveltejs/adapter-node` 6.0.5 behind `bin/server.ts`, which enforces methods, headers and the public path list |
| Hosting | systemd on the owner's Ubuntu server, loopback port 4311, behind Caddy with automatic HTTPS |
| Toolchain | Node 26.13.1 and pnpm 12.18.0, exact pins at the host baseline and a committed `pnpm-lock.yaml` |

## Routes

| URL | Behavior |
| --- | --- |
| `/` | Latest post and post count; stays 200 during a database outage |
| `/about`, `/contact`, `/projects`, `/services` | Prerendered HTML; no database access |
| `/blog`, `/blog?page=2` | Ten published posts per page |
| `/blog/{slug}` | One published post, escaped into paragraphs |
| `/feed.xml` | The latest twenty published posts, RSS 2.0, `application/xml` |
| `/robots.txt`, `/manifest.webmanifest` | Crawler rules and web manifest, cacheable for five minutes |
| `/healthz` | `{"status":"ok","revision":"<commit>","database":"ok"}` after a real database query; 503 when PostgreSQL cannot answer |
| `/css/site.css`, `/icon.svg` | The compiled stylesheet (five minutes) and the icon (one day) |
| `/resume.pdf` | Stephen's résumé, a static two-page PDF, cacheable for five minutes |

Only GET and HEAD are allowed (other methods get 405). Unknown and private
paths return 404 with noindex. Every other response is no-store. The www hostname redirects permanently to the
apex, keeping path and query. Canonical URLs come from the configured
`APP_URL`, never the request's Host header. When the database is down, the
blog, posts and feed return 503 with `Retry-After: 60` and no-store.

## Development

Use the pinned Node and pnpm (`.node-version`, `packageManager`;
`pnpm-workspace.yaml` sets `engineStrict` and `saveExact`). On the VM, prefix
every command with `node-26`.

```sh
pnpm install --frozen-lockfile
APP_ENV=local pnpm run dev     # http://127.0.0.1:8000
```

With `APP_ENV=local` and no `PGDATABASE`, the blog previews empty. To read a
local database, set `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER` and `PGPASSWORD`
for a read-only role; [.env.example](.env.example) lists the fields. A
configured but unreachable database is treated as an outage. `APP_URL` is an
origin with no path or trailing slash, HTTPS in production. Never commit
secrets.

The checks, the same ones CI runs:

```sh
pnpm run check                     # svelte-check and TypeScript
pnpm run db:check                  # Drizzle schema has no unreviewed changes
pnpm run test                      # unit tests
APP_ENV=production pnpm run build  # web build, CLI and the HTTP smoke check
APP_ENV=local PORT=8000 pnpm start # run the built server
```

The rehearsal starts a disposable PostgreSQL cluster (not your normal
database), runs the database suite against real role privileges, then the HTTP
suite against the built server with data, during an outage and after recovery:

```sh
LC_ALL=en_US.UTF-8 PGBIN=/opt/homebrew/opt/postgresql@18/bin bash deploy/rehearse.sh
```

On Ubuntu `PGBIN` defaults to `/usr/lib/postgresql/18/bin`. Set `TEST_PGPORT`
if port 55431 is taken, or `TEST_WEB_PORT` if 54311 is. `make verify` runs
every check above, the rehearsal, the shell checks and `git diff --check` in
order, and finds Homebrew's PostgreSQL 18 on macOS by itself.

### Changing the schema

Edit `src/db/schema.ts`, run `pnpm exec drizzle-kit generate --name=NAME`, review the
SQL in `drizzle/` (add grants or PostgreSQL statements Drizzle cannot express),
then `pnpm run db:check` and the rehearsal. `bin/schema.ts` (`pnpm run schema`
with `MIGRATION_CONFIG`) is the only thing that applies migrations; never run
`drizzle-kit push`, `pull` or `migrate` against a real database.

### Editing pages and the portfolio

Pages are in `src/routes/`. Prices come from `src/lib/services.ts` and the
work history from `src/lib/resume.ts`; both are the owner's statements and
change only on the owner's word. Every project card comes from the typed inventory
in `src/lib/projects.ts`; check a project's evidence in
[docs/portfolio.md](docs/portfolio.md) before changing its card, and keep
`tests/http.ts` in step. [docs/content.md](docs/content.md) covers pages and
the publishing CLI.

## Publishing and security

Posts live in PostgreSQL `app.posts` and are written only through the
`dunamismax-posts` CLI, with its own database role and config. The website role
can read only the `app.public_posts` view, which leaves out drafts and posts not
yet due, and cannot write. Migration credentials are operator-only, and the
`drizzle` journal schema is owner-only. Builds never receive database
credentials or post data. See [docs/content.md](docs/content.md),
[docs/architecture.md](docs/architecture.md) and
[docs/production.md](docs/production.md).

## Repository layout

| Path | Purpose |
| --- | --- |
| `src/routes/` | Pages, loads and endpoints; static pages set `prerender = true` |
| `src/routes/+layout.svelte`, `src/lib/components/` | Metadata, navigation, footer, the shared project card, call to action, stacked mark, diagrams and icons (imported as `#lib/*`) |
| `src/lib/projects.ts` | Typed portfolio inventory: groups, order, anchors and featured projects |
| `src/lib/services.ts`, `src/lib/resume.ts` | The offer's prices and contact address; the work history on About |
| `src/lib/` | Post reads, publishing, validation, safe text, RSS and the shared HTTP boundary constants |
| `src/app.css`, `src/styles/site.css` | Tailwind CSS 4 entry and the hand-written stylesheet |
| `src/hooks.server.ts`, `src/app.html` | Response headers, sanitized errors and the HTML shell |
| `src/db/` | Drizzle schema, website and operator connections, catalog and content digests |
| `drizzle/` | Reviewed SQL migrations, journal and snapshots |
| `database/baseline-catalog.json` | Production's pre-Drizzle catalog, required for adoption |
| `bin/` | HTTP server, publishing CLI, schema applier, database verification |
| `tests/` | Unit, HTTP and isolated database tests |
| `static/` | The icon and the résumé PDF |
| `resume/` | The résumé's source (`resume.html`) and `build.sh`, which prints it to `static/resume.pdf` |
| `deploy/` | systemd unit, Caddy template, build (`build.sh`), locked fix-forward deploy with a candidate check (`deploy.sh`), rehearsal, publishing wrapper |
| `docs/` | Architecture, content, production runbook, portfolio evidence, migration history |

## Continuous integration

GitHub Actions ([verify.yml](.github/workflows/verify.yml)) runs on every push
to `main`, weekly and on demand. It checks the pinned Node and pnpm, installs
with `pnpm install --frozen-lockfile`, runs `pnpm run check`, `pnpm run db:check`, `pnpm run test` and the
production build, checks the deploy scripts with `bash -n` and ShellCheck,
runs the rehearsal against a disposable PostgreSQL 18 cluster with synthetic
data, and fails on any `pnpm audit` finding of moderate severity or above. CI gets no production credentials and never deploys. Dependency
updates are reviewed and committed by hand on `main`; there is no Dependabot.
A pnpm override (`pnpm-workspace.yaml`) pins drizzle-kit's legacy `@esbuild-kit` loader to the tree's
patched esbuild until drizzle-kit drops it.

## Documentation

- [AGENTS.md](AGENTS.md): how work is done here (for agents and humans)
- [BUILD.md](BUILD.md): current status, decisions, next steps and release records
- [docs/architecture.md](docs/architecture.md),
  [docs/content.md](docs/content.md),
  [docs/production.md](docs/production.md),
  [docs/portfolio.md](docs/portfolio.md),
  [docs/migration.md](docs/migration.md)

## License

MIT. See [LICENSE](LICENSE).
