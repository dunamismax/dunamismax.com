// Portfolio inventory. Only projects whose source is public are listed (owner,
// 2026-12-04): a project in a private repository does not get a card. Every claim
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

const feltprep: Project = {
  id: 'feltprep',
  name: 'FeltPrep',
  status: 'Live',
  tone: 'active',
  role: 'Poker solver · Rust & SvelteKit',
  tagline: 'MIT-licensed, self-hostable no-limit Texas hold’em postflop GTO solver and study workbench with a native multi-threaded Rust engine on the server and a Svelte 5 studio in the browser.',
  detail: 'Multi-threaded Discounted CFR, CFR+, and PCFR+ with suit isomorphism run in a dedicated Rust Axum service (feltprep-api), streaming live measured best-response exploitability and tournament ICM NashConv. Includes interactive node locking, synchronized side-by-side comparisons, range/equity/blocker analytics, aggregate flop reports, and zstd-compressed .fpsol archives indexed in PostgreSQL 18. Released at v1.0.0 with a Docker self-hosting kit.',
  stack: ['Rust', 'Axum', 'SvelteKit', 'TypeScript', 'PostgreSQL'],
  links: [
    { label: 'Open studio', href: 'https://feltprep.com' },
    { label: 'Source', href: gh('feltprep') },
  ],
};

const rivermind: Project = {
  id: 'rivermind-poker',
  name: 'RiverMind Poker',
  status: 'Live',
  tone: 'active',
  role: 'Poker AI · Web, iPhone & hosting',
  tagline: 'Free no-limit Texas hold’em at two to nine seats on the web and iPhone, against honest poker bots and anonymous people. Play money only.',
  detail: 'Released at v1.0.0 with a native SwiftUI iPhone app on TestFlight. A fuzz-tested TypeScript engine and table server run inside SvelteKit over WebSockets with PostgreSQL persistence, kept byte-identical to its Rust reference core. Offline Rust MCCFR trainers produce the evaluated champion bots, and table voice is end-to-end encrypted (SFrame under MLS group keys) through a mediasoup relay that cannot decrypt it. GPL-3.0 licensed.',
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

const hollerkey: Project = {
  id: 'hollerkey',
  name: 'HollerKey',
  status: 'Live',
  tone: 'active',
  role: 'Encrypted voice · Web, iPhone & self-hosting',
  tagline: 'Free, anonymous, self-hosted, end-to-end encrypted walkie-talkie, voice calls, and moderated group audio meetings. Zero sign-up, zero text chat, and no server that can hear what is said.',
  detail: 'Released at v1.0.0 on the web, as a 60-second multi-arch Docker self-hosting kit, and on invite-only iOS TestFlight (SwiftUI with a native Rust mls-rs and str0m engine). Every Opus frame is sealed with SFrame (RFC 9605) under MLS (RFC 9420) group keys with optional #k= room secrets and relayed by a standalone mediasoup service that cannot decrypt it. GPL-3.0 licensed.',
  stack: ['SvelteKit', 'TypeScript', 'Rust', 'SwiftUI', 'WebRTC', 'PostgreSQL'],
  links: [
    { label: 'Open channel', href: 'https://hollerkey.com' },
    { label: 'Source', href: gh('hollerkey') },
  ],
};

const fileferry: Project = {
  id: 'fileferry',
  name: 'FileFerry',
  status: 'In development',
  tone: 'phase-0',
  role: 'Encrypted file transfer · Web & self-hosting',
  tagline: 'MIT-licensed, zero-knowledge, end-to-end encrypted ephemeral file transfer. Drop a file, share a #k= link the server never sees, burn after download, with zero sign-up.',
  detail: 'Encrypts files, filenames, folder trees, and notes client-side with WebCrypto AES-256-GCM in streaming 5 MiB chunks derived via HKDF-SHA-256, paired with atomic burn-after-download leases and zero-access-log hosting on SvelteKit, Node 26, and PostgreSQL 18. The core transfer and crypto engine are live at fileferry.app as active development continues toward v1.0.0.',
  stack: ['SvelteKit', 'TypeScript', 'WebCrypto', 'PostgreSQL', 'Drizzle'],
  links: [
    { label: 'Open preview', href: 'https://fileferry.app' },
    { label: 'Source', href: gh('fileferry') },
  ],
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
    title: 'Games & poker',
    summary: 'A native Rust postflop GTO solver and a live no-limit poker site with evaluated bots and encrypted table voice.',
    projects: [feltprep, rivermind],
  },
  {
    id: 'group-apps',
    title: 'Apps & websites',
    summary: 'Web apps, native iOS releases, and websites I have designed, built, and shipped: Bible reading, encrypted voice, encrypted file transfer, this site, and the status page for the server behind them.',
    projects: [daybyword, hollerkey, fileferry, site, status],
  },
  {
    id: 'group-developer-tools',
    title: 'Bots, tools & teaching',
    summary: 'Focused programs and open-source teaching material that other people use.',
    projects: [mtg, cbook, gowebserver],
  },
];

export const allProjects: readonly Project[] = projectGroups.flatMap((group) => group.projects);

/** Shown on the home page, in this order. */
export const featuredProjects: readonly Project[] = [feltprep, hollerkey, rivermind, daybyword, fileferry, cbook];
