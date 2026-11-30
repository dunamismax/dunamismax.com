// Portfolio inventory. Every claim here is grounded in the dated evidence in
// docs/portfolio.md; recheck the project's runtime and documentation before
// changing a status, stack or description. Anchor ids are public URLs: keep them.

export type StatusTone = 'active' | 'shipped' | 'phase-0';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  status: string;
  tone: StatusTone;
  role: string;
  tagline: string;
  detail: string;
  stack: readonly string[];
  links: readonly ProjectLink[];
  note?: string;
  /** Accent top border on the card (`project-card--featured`). Not the Home selection: that is `featuredProjects`. */
  highlight?: boolean;
}

export interface ProjectGroup {
  id: string;
  title: string;
  summary: string;
  projects: readonly Project[];
}

const gh = (repo: string) => `https://github.com/dunamismax/${repo}`;

const rivermind: Project = {
  id: 'rivermind-poker',
  name: 'RiverMind Poker',
  status: 'Live',
  tone: 'active',
  role: 'Poker AI · Development & hosting',
  tagline: 'Free no-limit Texas hold’em in the browser, at tables of two to nine seats against bots that are always labelled as bots. Play money only.',
  detail: 'A TypeScript table server with a fuzz-tested no-limit engine and hand histories runs inside the SvelteKit application and streams play over WebSockets to desktop and mobile browsers, with tables and hands kept in PostgreSQL. A separate Python training pipeline uses Monte Carlo counterfactual regret minimization to build stronger bots. It grew out of an open-source, Pluribus-inspired codebase and stays GPL-licensed.',
  stack: ['SvelteKit', 'TypeScript', 'PostgreSQL', 'WebSockets', 'Python'],
  links: [
    { label: 'Play', href: 'https://rivermindpoker.com' },
    { label: 'Source', href: gh('rivermind-poker') },
  ],
};

const vincentsawyer: Project = {
  id: 'vincent-sawyer',
  name: 'vincentsawyer.org',
  status: 'Live',
  tone: 'active',
  role: 'Ministry archive · Development & hosting',
  tagline: 'The website and permanent archive of my father’s ministry: sermons, Bible studies, and pastoral training from decades of preaching and teaching.',
  detail: 'More than thirty courses with syllabi and teaching notes, Scripture-indexed resources, and featured sermons, served by SvelteKit and PostgreSQL with Drizzle. Original files are preserved byte-for-byte behind a validated, checksummed content catalog.',
  stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle'],
  links: [{ label: 'Visit website', href: 'https://vincentsawyer.org' }],
};

const grace: Project = {
  id: 'grace-and-footnotes',
  name: 'Grace & Footnotes',
  status: 'Live',
  tone: 'active',
  role: 'Publishing · Development & hosting',
  tagline: 'My Christian writing website, built around a readable, accessible publishing experience and content I host myself.',
  detail: 'SvelteKit and PostgreSQL with Drizzle serve essays, scheduled publication, RSS, study dates, and downloadable resources. Every page reads fully without JavaScript; the only browser script is a small theme switch. A shell-based publishing workflow uses its own database identity, kept apart from the public website.',
  stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle'],
  links: [{ label: 'Visit website', href: 'https://graceandfootnotes.com' }],
};

const site: Project = {
  id: 'personal-website',
  name: 'dunamismax.com',
  status: 'Live',
  tone: 'active',
  role: 'Services & portfolio · Development & hosting',
  tagline: 'This site, with my services, résumé, portfolio, and blog: SvelteKit, Svelte, strict TypeScript, PostgreSQL with Drizzle ORM, semantic HTML, and Tailwind CSS. No browser JavaScript.',
  detail: 'Prerendered pages, server-rendered posts and RSS, a read-only public database account, and immutable, versioned releases behind Caddy keep the application small and inspectable.',
  stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Node.js', 'Caddy'],
  links: [{ label: 'Source', href: gh('dunamismax.com') }],
};

const imaging: Project = {
  id: 'imaging-services',
  name: 'Imaging Services website',
  status: 'Hosted demo',
  tone: 'phase-0',
  role: 'Business website · Development & deployment',
  tagline: 'A bespoke replacement for an existing WordPress website, covering company services, equipment, practice specialties, and contact information.',
  detail: 'Thirteen approved pages run as a review demo on SvelteKit, strict TypeScript, and PostgreSQL with a typed Drizzle data layer. The company’s main website has not been cut over.',
  stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle'],
  links: [],
  note: 'Demo under review · Private source',
};

const redemption: Project = {
  id: 'redemption-paid-in-full',
  name: 'Redemption Paid in Full',
  status: 'Live',
  tone: 'active',
  role: 'Outreach website · Design & development',
  tagline: 'The outreach website for a Christian biker group in Southwest Florida. Its address is printed on the card members hand to other riders; the site shares the Gospel in plain words, invites them to the monthly ride, and gives them a phone number and an email address.',
  detail: 'A home page, a gallery of 33 photos, and a friendly “wrong turn” page, live since October 13, 2026. It is deliberately plain HTML, one stylesheet, and one small script, so the group’s leader changes the wording and adds photos himself in his hosting account’s editor. Nothing loads from anyone else: no third-party scripts, fonts, or trackers, and photos are published with their location data removed. It runs on the group’s own shared hosting.',
  stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'Apache'],
  links: [{ label: 'Visit website', href: 'https://redemptionpaidinfull.org' }],
};

const fieldcadence: Project = {
  id: 'field-cadence',
  name: 'Field Cadence',
  status: 'In development',
  tone: 'phase-0',
  role: 'Field-service platform · Product & engineering',
  tagline: 'Service-desk software for x-ray and imaging dealers that knows when every machine is due: customers, sites, equipment by serial number, tickets, and recurring requirements.',
  detail: 'Next due dates are computed, never typed. A nightly run proposes who should do the work and when, the office dispatches from a web board, and technicians close tickets from their phones, even with no signal. SvelteKit, PostgreSQL, Drizzle, and Better Auth, with a SwiftUI iPhone app on the same API. The foundation and the app shells are built and tested, and run at fieldcadence.app as a development preview that is not yet open to other dealers.',
  stack: ['SvelteKit', 'TypeScript', 'PostgreSQL', 'Better Auth', 'SwiftUI'],
  links: [],
  note: 'Private source · In development',
};

const daybyword: Project = {
  id: 'day-by-word',
  name: 'Day by Word',
  status: 'In development',
  tone: 'phase-0',
  role: 'Bible reading app · iPhone, iPad & web',
  tagline: 'A Bible reading companion: find a plan that fits, see today’s reading at a glance, keep an honest record, and get a welcoming way back after missed days.',
  detail: 'A native iPhone and iPad app in Swift and SwiftUI, with reminders and widgets, plus a web version on SvelteKit and PostgreSQL, running at daybyword.com as a development preview. It never shows Bible text itself; you keep reading in your own Bible or app. Not yet released.',
  stack: ['Swift', 'SwiftUI', 'SvelteKit', 'TypeScript', 'PostgreSQL'],
  links: [{ label: 'Source', href: gh('daybyword') }],
};

const hollerkey: Project = {
  id: 'hollerkey',
  name: 'HollerKey',
  status: 'In development',
  tone: 'phase-0',
  role: 'Encrypted voice · Product & engineering',
  tagline: 'Anonymous, self-hosted, end-to-end encrypted walkie-talkie, voice calls, and group audio meetings in the browser, with a native iPhone and iPad app planned. No sign-up, no text chat, and no server that can hear what is said.',
  detail: 'It carries over the encrypted table voice already running in RiverMind Poker: SFrame (RFC 9605) media encryption under MLS (RFC 9420) group keys, relayed by a mediasoup server that cannot decrypt it. hollerkey.com serves a placeholder page while the voice stack is ported; nobody can talk on it yet.',
  stack: ['SvelteKit', 'TypeScript', 'PostgreSQL', 'WebRTC', 'MLS', 'SFrame'],
  links: [
    { label: 'Website', href: 'https://hollerkey.com' },
    { label: 'Source', href: gh('hollerkey') },
  ],
};

const rustdesk: Project = {
  id: 'rustdesk',
  name: 'RustDesk remote support',
  status: 'In service',
  tone: 'active',
  role: 'Company IT · Deployment & operations',
  tagline: 'I self-host RustDesk for my entire company, with the server and relay running on Ubuntu in Docker. The customer-facing support site at xrayservice.net provides a preconfigured Windows client.',
  detail: 'I maintain the download flow, weekly installer builds with checksum, Authenticode, and certificate verification, monitoring, and daily service backups. Customers get connected without entering any server settings.',
  stack: ['RustDesk', 'Docker', 'Ubuntu', 'Caddy', 'SvelteKit', 'Windows'],
  links: [{ label: 'Support website', href: 'https://xrayservice.net' }],
  highlight: true,
};

const office: Project = {
  id: 'office-automation',
  name: 'Imaging Services office automation',
  status: 'In service',
  tone: 'active',
  role: 'Company operations · AI agents & automation',
  tagline: 'The back office of the imaging company I work for, run by AI agents under my approval. They answer customer email, send quotes and estimates, prepare renewal invoices, follow up on unpaid support invoices, and keep the support-contract tracker current.',
  detail: 'A Python tool joins QuickBooks Online with the contract and calibration trackers into one record per customer, gives each a coverage status, and turns the differences into guarded, cell-by-cell updates. It has 30 commands and 360 tests, and has been in daily use since November 11, 2026. Anything that changes what a customer pays waits for my approval.',
  stack: ['Python', 'uv', 'QuickBooks Online', 'Microsoft 365', 'MCP'],
  links: [],
  note: 'Private company tooling',
};

const status: Project = {
  id: 'status',
  name: 'Dunamis Status',
  status: 'Live',
  tone: 'active',
  role: 'Monitoring · Development & operations',
  tagline: 'A self-hosted operations dashboard for website health, services, backups, incidents, deployments, and repository status.',
  detail: 'A five-minute TypeScript collector records bounded checks in PostgreSQL. The SvelteKit site reads those snapshots through a separate, read-only account and marks stale data instead of presenting it as current.',
  stack: ['SvelteKit', 'TypeScript', 'PostgreSQL', 'Drizzle', 'systemd'],
  links: [
    { label: 'View status', href: 'https://status.dunamismax.com' },
    { label: 'Source', href: gh('status.dunamismax') },
  ],
};

const backups: Project = {
  id: 'backups',
  name: 'Server backup & recovery',
  status: 'Scheduled',
  tone: 'active',
  role: 'Infrastructure · Recovery planning',
  tagline: 'Daily backup automation for the Ubuntu server, its PostgreSQL databases, and the RustDesk service.',
  detail: 'Nightly PostgreSQL dumps, configuration, and service inventory are encrypted with age and kept off the server, restores are checked in an isolated PostgreSQL instance, and rebuild instructions stay current. Recovery planning is part of operating the service.',
  stack: ['Ubuntu', 'PostgreSQL', 'age', 'systemd', 'Bash'],
  links: [],
  note: 'Private operational tooling',
};

const ddns: Project = {
  id: 'dns-automation',
  name: 'Dynamic DNS automation',
  status: 'Scheduled',
  tone: 'active',
  role: 'Network operations · Automation',
  tagline: 'A TypeScript command-line updater keeps selected Cloudflare DNS records aligned with the server’s public address.',
  detail: 'A systemd timer runs every five minutes. It manages an explicit list of records by exact ID, checks for drift even when the address has not changed, and has a dry-run mode so changes can be inspected before they are applied.',
  stack: ['TypeScript', 'Cloudflare API', 'Node.js', 'systemd'],
  links: [],
  note: 'Part of the support infrastructure',
};

const mtg: Project = {
  id: 'mtg-card-bot',
  name: 'MTG Card Bot',
  status: 'In service',
  tone: 'active',
  role: 'Community tooling · Development & operations',
  tagline: 'A Discord bot that brings Magic: The Gathering card search, pricing, legality, and rulings into the conversation using Scryfall data.',
  detail: 'Inline [[card]] lookups, prefix commands, and slash commands with live autocomplete, plus typo-tolerant matching and composite images for multi-card requests. Python 3.13, discord.py, and httpx respect Scryfall’s rate limits and cache responses; it runs as a systemd service on Ubuntu.',
  stack: ['Python', 'discord.py', 'httpx', 'uv', 'systemd'],
  links: [{ label: 'Source', href: gh('mtg-card-bot') }],
};

const gowebserver: Project = {
  id: 'go-web-server',
  name: 'go-web-server',
  status: 'Published',
  tone: 'shipped',
  role: 'Open-source template · Go',
  tagline: 'A starting point for server-rendered web applications in Go: sign-up and sign-in, role-based access, an admin screen, PostgreSQL with migrations, and tests that run against a real database, all compiled into one static binary.',
  detail: 'The standard library’s net/http router, templ components, htmx, Tailwind CSS from its standalone CLI, pgx with sqlc-generated queries, goose migrations, server-side sessions, and Argon2id passwords. The whole toolchain is Go, with no Node.js and no bundler. It is my second most-starred public repository.',
  stack: ['Go', 'templ', 'htmx', 'PostgreSQL', 'sqlc', 'Tailwind CSS'],
  links: [{ label: 'Source', href: gh('go-web-server') }],
};

const cbook: Project = {
  id: 'c-from-the-ground-up',
  name: 'C From The Ground Up',
  status: 'Published',
  tone: 'shipped',
  role: 'Open-source book · Writing & teaching',
  tagline: 'A free, progressive C course of 38 runnable lessons, from Hello World to sockets, processes, threads, and an ncurses text adventure, then debugging, undefined behavior, and testing.',
  detail: 'Six parts of short lessons with the explanation in the comments and the code inline, built against C23 with a C17 fallback. The course website is SvelteKit, built from the same lesson files, with an mdBook edition kept as a mirror. It is my most-starred public repository.',
  stack: ['C', 'POSIX', 'ncurses', 'SvelteKit', 'mdBook'],
  links: [
    { label: 'Course website', href: 'https://cfromthegroundup.com' },
    { label: 'Book edition', href: 'https://dunamismax.github.io/c-from-the-ground-up/' },
    { label: 'Source', href: gh('c-from-the-ground-up') },
  ],
};

export const projectGroups: readonly ProjectGroup[] = [
  {
    id: 'group-games',
    title: 'Games & play',
    summary: 'A poker site with a live table server and bots trained by poker AI that you can sit down against.',
    projects: [rivermind],
  },
  {
    id: 'group-apps',
    title: 'Websites & publishing',
    summary: 'Websites I have designed and built: SvelteKit, TypeScript, and PostgreSQL applications for family, personal, and business publishing, and a plain hand-edited site for a local group.',
    projects: [vincentsawyer, grace, redemption, site, imaging],
  },
  {
    id: 'group-in-development',
    title: 'Apps in development',
    summary: 'Products under active construction, built in the open where the source is public and described only as far as they actually go.',
    projects: [fieldcadence, daybyword, hollerkey],
  },
  {
    id: 'group-infrastructure',
    title: 'Infrastructure & support',
    summary: 'Services I operate: remote access and office automation for the company, visibility into system health, DNS, and recovery workflows.',
    projects: [rustdesk, office, status, backups, ddns],
  },
  {
    id: 'group-developer-tools',
    title: 'Bots, tools & teaching',
    summary: 'Small, focused programs and open-source teaching material that other people actually use.',
    projects: [mtg, cbook, gowebserver],
  },
];

export const allProjects: readonly Project[] = projectGroups.flatMap((group) => group.projects);

/** Shown on the home page, in this order. */
export const featuredProjects: readonly Project[] = [rustdesk, redemption, rivermind, vincentsawyer, grace, cbook];
