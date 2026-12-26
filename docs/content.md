# Editing the portfolio

Approved pages live in `src/routes/` (`+page.svelte`, with metadata in the
matching `+page.ts`).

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
