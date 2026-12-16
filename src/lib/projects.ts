// Portfolio inventory. Only projects whose source is public are listed (owner,
// 2026-12-04): a project in a private repository does not get a card. The one
// exception is vincentsawyer.org (owner, 2026-12-15, BUILD D-12): its card links
// to the public website and App Store, never to the private source. Every claim
// here is grounded in the dated evidence in docs/portfolio.md; recheck the
// project's runtime and documentation before changing a status, stack or
// description. Anchor ids are public URLs: keep them.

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

const ownrmm: Project = {
  id: 'ownrmm',
  name: 'OwnRMM',
  status: 'In development',
  tone: 'phase-0',
  highlight: true,
  role: 'Self-hosted RMM · Rust, PostgreSQL & SvelteKit',
  tagline: 'Remote monitoring and management written from scratch in Rust: one server, one small agent, one PostgreSQL database, and a static SvelteKit console. MIT licensed, one edition, no paid tier, and no telemetry.',
  detail: 'In active development (Phase 1) with the project site live at ownrmm.com. The wire protocol, offline release-manifest checks, tenant-isolated PostgreSQL 18 schema, hash-chained audit log, and operator sign-in with password, TOTP, sessions, roles, and step-up are built; passkeys, agent enrollment, and the Windows agent come next. Version 1.0 targets Windows 10, 11, and Server with Defender policy enforcement, Windows Update rings, scripts, RustDesk integration, and backup monitoring, with macOS and Linux after.',
  stack: ['Rust', 'Axum', 'PostgreSQL', 'SvelteKit', 'TypeScript', 'Caddy'],
  links: [
    { label: 'Project site', href: 'https://ownrmm.com' },
    { label: 'Source', href: gh('ownrmm') },
  ],
};

const rivermind: Project = {
  id: 'rivermind-poker',
  name: 'RiverMind Poker',
  status: 'Live',
  tone: 'active',
  role: 'Poker AI · Web, iPhone & hosting',
  tagline: 'Free no-limit Texas hold’em at two to nine seats on the web and iPhone: cash tables, tournaments, private home games, and a built-in Strategy Trainer against honest poker bots and other people. Play money only.',
  detail: 'Live at rivermindpoker.com with a native SwiftUI iPhone app on TestFlight. A fuzz-tested TypeScript engine and table server run inside SvelteKit over WebSockets with PostgreSQL persistence, kept byte-identical to its Rust reference core. Evaluated bots are trained offline in Rust (MCCFR) and served from the Rust core with real-time search and an embedded postflop coaching solver, while table voice is end-to-end encrypted (SFrame under MLS group keys) through a mediasoup relay that cannot hear it. GPL-3.0 licensed.',
  stack: ['SvelteKit', 'Rust', 'TypeScript', 'SwiftUI', 'PostgreSQL', 'WebSockets'],
  links: [
    { label: 'Play', href: 'https://rivermindpoker.com' },
    { label: 'Source', href: gh('rivermind-poker') },
  ],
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

const daybyword: Project = {
  id: 'day-by-word',
  name: 'Day by Word',
  status: 'Live',
  tone: 'active',
  role: 'Bible reading app · iPhone, iPad & web',
  tagline: 'A free Bible reading companion for iPhone, iPad, and the web: choose among eight original plans, see today’s reading at a glance, keep an honest record, and get a welcoming way back after missed days.',
  detail: 'Version 1.0 is live on the US Apple App Store (free, native Swift 6 and SwiftUI with Home Screen and Lock Screen widgets, reminders, Siri and Shortcuts, printable weeks, and calendar export) and as an installable offline web app at daybyword.com on SvelteKit and PostgreSQL 18. One shared reading-rule specification powers both the Swift and TypeScript engines; it never shows Bible text itself and keeps every reader’s record on their own device.',
  stack: ['Swift', 'SwiftUI', 'SvelteKit', 'TypeScript', 'PostgreSQL'],
  links: [
    { label: 'App Store', href: 'https://apps.apple.com/us/app/day-by-word/id6829425132' },
    { label: 'Visit website', href: 'https://daybyword.com' },
    { label: 'Source', href: gh('daybyword') },
  ],
};

const rustbook: Project = {
  id: 'rust-from-the-ground-up',
  name: 'Rust From The Ground Up',
  status: 'Live',
  tone: 'active',
  role: 'Open-source course · Rust & SvelteKit',
  tagline: 'A free, progressive Rust course of 64 runnable Cargo lessons in eight parts, from Hello World to ownership, traits, async networking, unsafe Rust, C interop, and a persistent key-value store capstone.',
  detail: 'Sister course to C From The Ground Up, built natively for Linux, macOS, and Windows. Includes 30 compiler-verified error lessons, 256 compiler-verified quiz questions, 192 self-checking Cargo exercises with worked solutions, and Rust Playground links. The SvelteKit 3 course website at rustfromthegroundup.com is built directly from the repository’s lessons. MIT licensed.',
  stack: ['Rust', 'Cargo', 'Tokio', 'SvelteKit', 'TypeScript', 'Tailwind CSS'],
  links: [
    { label: 'Course website', href: 'https://rustfromthegroundup.com' },
    { label: 'Source', href: gh('rustfromthegroundup') },
  ],
};

const vincentsawyer: Project = {
  id: 'vincent-sawyer',
  name: 'vincentsawyer.org',
  status: 'Live',
  tone: 'active',
  role: 'Sermon archive & teaching · Web, iOS & hosting',
  tagline: 'The website and iPhone and iPad app I built for my father, Pastor Vincent Sawyer: his sermons, sermon notes, Bible Institute courses, and pastoral training, kept in one place for anyone who wants to study the Word.',
  detail: 'More than 1,600 sermon recordings from 1991 to 2026 with podcast feeds, the 340 broadcasts of his radio program “Faithful Word”, about 1,370 sermon notes and 41 courses as free PDFs, pages for every passage of Scripture, and search across his notes, syllabi, and the words spoken in the sermons. An on-device pipeline transcribes each recording and checks the speaker’s voice before it is published. SvelteKit 3 and PostgreSQL 18 through Drizzle serve the site, an online reader for his book, and the JSON API behind a free native SwiftUI app on the App Store with no third-party dependencies, offline audio, and no tracking. The source is private; the site and app are public.',
  stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle', 'SwiftUI', 'Python'],
  links: [
    { label: 'Visit website', href: 'https://vincentsawyer.org' },
    { label: 'App Store', href: 'https://apps.apple.com/us/app/vincent-sawyer/id6842443242' },
  ],
};

const apologetics: Project = {
  id: 'apologetics',
  name: 'Apologetics',
  status: 'Live',
  tone: 'active',
  role: 'Christian essays & answers · Writing, development & hosting',
  tagline: 'A Christian study and writing desk with a reading site at apologetics.page: essays and short answers to questions about Jesus, the Trinity, and the Bible, starting with “If Jesus Is God, Why Does He Have a God?” and 13 linked Quick Answers.',
  detail: 'Every quotation and historical claim links to a source a reader can check, and opposing readings are stated as their own advocates would put them. The site is SvelteKit 3 and Svelte 5 with strict TypeScript and Tailwind CSS 4; each release publishes an immutable edition of the library to PostgreSQL 18 through Drizzle, read by a read-only role, and the tests require every database-served page to match the same page compiled from source. Answer search works with or without JavaScript, with no analytics, cookies, or third-party assets.',
  stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle', 'Caddy'],
  links: [
    { label: 'Visit website', href: 'https://apologetics.page' },
    { label: 'Source', href: gh('apologetics') },
  ],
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
    id: 'group-systems',
    title: 'Systems & infrastructure',
    summary: 'Flagship self-hosted systems software written in Rust for real IT operations.',
    projects: [ownrmm],
  },
  {
    id: 'group-games',
    title: 'Games & poker',
    summary: 'A live no-limit poker site and iPhone app with evaluated Rust-trained bots, a Strategy Trainer, and encrypted table voice.',
    projects: [rivermind],
  },
  {
    id: 'group-apps',
    title: 'Apps & websites',
    summary: 'Web apps, native iOS releases, and websites I have designed, built, and shipped: Bible reading, my father’s sermon archive, Christian essays and answers, and this site.',
    projects: [daybyword, vincentsawyer, apologetics, site],
  },
  {
    id: 'group-developer-tools',
    title: 'Courses, bots & templates',
    summary: 'Open-source programming courses, focused programs, and starter templates.',
    projects: [rustbook, cbook, mtg, gowebserver],
  },
];

export const allProjects: readonly Project[] = projectGroups.flatMap((group) => group.projects);

/** Shown on the home page, in this order. */
export const featuredProjects: readonly Project[] = [ownrmm, rivermind, rustbook, daybyword, vincentsawyer, cbook];
