# Publishing

The commands below describe the current TypeScript/PostgreSQL workflow.

Approved pages live in `src/routes/` (`+page.svelte`, with metadata in the
matching `+page.ts` or `+page.server.ts`).

The offer has one definition, `src/lib/services.ts`: $250 to design and build
a website, and $10 a month for hosting and a domain name (when available for
$15 or less, BUILD.md D-10). Home, Services, Contact, the footer
and the site description read the figures from there, and the tests pin them.
Describe the offer only in the owner's terms: do not add turnaround times,
page limits, refund or renewal terms, uptime promises or "free" estimates
that the owner has not stated. The work history on About is
`src/lib/resume.ts`, which follows the owner's résumé.

## The résumé

`resume/resume.html` is the source of the résumé and `static/resume.pdf` is
the published copy, served at `/resume.pdf` and linked from About. After any
edit, rebuild and commit both files:

```sh
bash resume/build.sh
```

The script prints the page with headless Chrome or Chromium (set `CHROME` if
it is not found), sets the title, author, subject and keywords with exiftool,
and refuses a result that is not two pages, tagged, fully embedded and
readable in section order by `pdftotext`. Keep it one column of real text
under the standard headings, with no tables, images or icons, so
applicant-tracking systems and language models read it correctly.

Every line of the résumé is the owner's statement or a fact recorded in
[docs/portfolio.md](portfolio.md): do not add a figure, title, date or
technology that is not in one of those. Keep `src/lib/resume.ts` saying the
same thing. The owner decided on November 30, 2026 that his résumé's contact
details (city, phone number and email address) may be published; credentials,
keys, server addresses and backup locations still never are.

Every portfolio card comes from the
typed inventory in `src/lib/projects.ts` (groups, order, anchors and the home
page's featured subset), rendered by `src/lib/components/ProjectCard.svelte`.
Only projects whose source is public are listed (owner, December 4, 2026): do
not add a card, a cross-link or a project-list mention for work kept in a
private repository. The one exception is vincentsawyer.org (owner, December 15,
2026, BUILD D-12): its card links to the public website and App Store, never
to the private source.
Do not change other project claims without checking their evidence in
[docs/portfolio.md](portfolio.md), and keep `tests/http.ts` in step with it.

Posts live authoritatively in PostgreSQL `app.posts`. Use an authorized shell:

```sh
sudo /usr/local/sbin/dunamismax-posts create first-note --title 'First note' --body-file /home/sawyer/drafts/first-note.txt
sudo /usr/local/sbin/dunamismax-posts validate first-note
sudo /usr/local/sbin/dunamismax-posts edit first-note --excerpt 'A short description.'
sudo /usr/local/sbin/dunamismax-posts schedule first-note --at 2099-10-01T09:00:00-04:00
sudo /usr/local/sbin/dunamismax-posts publish first-note
sudo /usr/local/sbin/dunamismax-posts unpublish first-note
sudo /usr/local/sbin/dunamismax-posts list --limit 50 --offset 0
sudo /usr/local/sbin/dunamismax-posts show first-note
```

The sample future date illustrates the required explicit UTC offset; choose the
intended publication time. New posts are drafts. Edit preserves slug, status and
date. Validate saves nothing; on a slug that does not exist yet it checks the
given fields as create would (title and body required) and says the slug is
new, so a draft can be checked before it is created. Publish deliberately
resets the publication instant to database time; schedule requires a future
instant; unpublish retains the date.
There is no public preview/admin endpoint. Blank lines become paragraphs; single
newlines become line breaks. HTML and Markdown remain literal, escaped text.
Titles/excerpts permit 240/600 Unicode characters, body 16,777,215 UTF-8 bytes.
Use `--body-file -` for UTF-8 stdin. JSON list/show intentionally contain private
content: use only trusted terminals and do not publish their output.

The root-owned wrapper takes a shared deployment lock for the command, loads
only `/etc/web-apps/dunamismax/publishing.env`, then drops to the independent
`sawyer` operator identity (separate from the website user). Deployment’s exclusive lock excludes
concurrent publishing. It never passes migration credentials or a database URL
to the web process. Direct local development uses `pnpm run posts ...` with
`POSTS_CONFIG` pointing to an absolute 0600 file owned by the invoking user
outside the checkout; that file is the sole configuration source. No inherited
website/admin credential fallback is allowed. Help needs no database/config.

The old PHP command is removed from this checkout, and its configuration was
frozen root-owned mode 0000 at the first cutover. MySQL is retired; PostgreSQL
is the only database, and releases only move forward.

## Drizzle implementation

The publisher (`src/lib/publisher.ts`) and CLI use Drizzle queries over one
dedicated node-postgres session per command, with unchanged commands, limits,
transactions, row locks and private list/show output. Only publish and schedule
write the publication instant, so edit and unpublish never round-trip stored
timestamps through JavaScript dates. Database errors are reported generically:
Drizzle query errors embed SQL parameters (post text) and are never printed.
