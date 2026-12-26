# dunamismax.com

[Stephen Sawyer’s portfolio](https://dunamismax.com) presents services, pricing,
six featured projects, the complete eight-project inventory, a résumé and contact
links. Caddy serves prerendered HTML and CSS directly. The pages use semantic HTML,
system fonts and inline SVG, follow the reader’s color scheme and need no JavaScript.

[GitHub](https://github.com/dunamismax/dunamismax.com) ·
[Codeberg](https://codeberg.org/dunamismax/dunamismax.com) ·
[Release records](BUILD.md) · [MIT license](LICENSE)

## Develop

Use Node 26.13.1 and pnpm 12.18.0. The compiler uses SvelteKit 3.4.0, Svelte
5.58.1, Vite 8.3.8, TypeScript 6.0.3, Tailwind CSS 4.3.5 and
`@sveltejs/adapter-static` 4.0.2. No credentials are necessary.

```sh
pnpm install --frozen-lockfile
make serve     # http://127.0.0.1:8000
make verify    # tested with Caddy 2.11.9, curl, ShellCheck and ports 54311 and 54312
pnpm audit --audit-level=moderate
```

The verification target checks scripts, installs from the lockfile, checks types,
runs unit tests and builds a temporary release. A loopback copy of the Caddy
fragment serves that release for HTTP, redirect and log privacy checks. CI runs
these checks and the dependency audit on pushes to main, pull requests, weekly
and on demand. CI has no production credentials and never deploys.

## Edit

- `src/routes` contains Home, Services, Work, About and Contact. Preserve
  `/`, `/services`, `/projects`, `/about`, `/contact` and project anchors.
- Edit pricing in `src/lib/services.ts`, work history in `src/lib/resume.ts`
  and project cards in `src/lib/projects.ts`. See [content](docs/content.md)
  and [portfolio evidence](docs/portfolio.md) before changing claims.
- Edit the résumé in `resume/resume.html`. Rebuild `static/resume.pdf`
  with `bash resume/build.sh` and commit both files together.
- Styles live in `src/styles/site.css`. Keep the brand mark consistent with
  `static/icon.svg`. See [architecture](docs/architecture.md) and [AGENTS.md](AGENTS.md).

## Release

Read [production](docs/production.md) for the host workflow. Only the files
selected by `deploy/build-static` reach the release. The compiler's `dist/`
directory includes internal metadata and is never a webroot.
