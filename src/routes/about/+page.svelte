<script lang="ts">
    import PagePlate from '#lib/components/PagePlate.svelte';
    import CallToAction from '#lib/components/CallToAction.svelte';
    import { roles } from '#lib/resume.ts';
    import { email, mailto } from '#lib/services.ts';
</script>

<section class="page-hero" aria-labelledby="about-title">
    <div class="hero-background" aria-hidden="true"></div>
    <div class="section-inner page-intro">
        <PagePlate symbol="briefcase" />
        <p class="eyebrow">Résumé · dunamismax</p>
        <h1 id="about-title">Stephen Sawyer</h1>
        <p class="lede lede--strong">IT director, full-stack developer, and web designer in Port Charlotte, Florida, with eleven years across IT operations, medical imaging systems, VoIP, and web development.</p>
        <p class="profile-intro">SvelteKit and TypeScript web development, Rust for compute-heavy engines and APIs, Python for automation, Swift for Apple clients, and practical Ubuntu systems administration. I connect application work with company IT, remote support, and the infrastructure I operate myself.</p>
        <p class="profile-intro">Available for website builds, custom development, and self-hosting or IT work.</p>
        <ul class="profile-links" aria-label="Contact and code">
            <li><a href={mailto} rel="me">{email}</a></li>
            <li><a href="https://github.com/dunamismax" rel="noopener noreferrer me" target="_blank">github.com/dunamismax</a></li>
            <li><a href="https://codeberg.org/dunamismax" rel="noopener noreferrer me" target="_blank">codeberg.org/dunamismax</a></li>
        </ul>
        <div class="hero-actions">
            <a href="/resume.pdf" class="button button-primary" download="Stephen_Sawyer_Resume.pdf" type="application/pdf">Download résumé (PDF)</a>
            <a href="/services" class="button button-secondary">Services &amp; pricing</a>
            <a href="/projects" class="button button-secondary">See my work</a>
        </div>
    </div>
</section>
<section class="page-section" aria-labelledby="history-title">
    <div class="section-inner profile-grid">
        <div class="section-heading">
            <p class="eyebrow">Work history</p>
            <h2 id="history-title">Where I’ve worked.</h2>
            <p>From a county help desk to X-ray systems in the field to directing IT for a medical imaging company. The same history, with skills and projects, is in <a href="/resume.pdf">my résumé (PDF)</a>.</p>
        </div>
        <ol class="timeline">
            {#each roles as role (role.dates)}
                <li class="timeline-item">
                    <p class="timeline-item__dates">{role.dates}</p>
                    <h3>{role.title}</h3>
                    <p class="timeline-item__org">{role.employer} · {role.place}</p>
                    <ul>{#each role.points as point (point)}<li>{point}</li>{/each}</ul>
                </li>
            {/each}
        </ol>
    </div>
</section>
<section class="page-section page-section--quiet" aria-labelledby="experience-title">
    <div class="section-inner profile-grid">
        <div class="section-heading">
            <p class="eyebrow">What I build and run</p>
            <h2 id="experience-title">What I take responsibility for.</h2>
            <p>My work combines building applications with the everyday work of hosting, supporting, monitoring, and maintaining them.</p>
        </div>
        <div class="experience-list">
            <article class="experience-item">
                <h3>Self-hosted systems &amp; RMM</h3>
                <p>I am building OwnRMM in the open: a self-hosted remote monitoring and management platform written from scratch in Rust with one server, one small agent, a tenant-isolated PostgreSQL 18 database, a hash-chained audit log, and a static SvelteKit console.</p>
                <a href="/projects#group-systems">Systems &amp; infrastructure <span aria-hidden="true">→</span></a>
            </article>
            <article class="experience-item">
                <h3>Company remote support</h3>
                <p>I self-host RustDesk for my entire company. I operate its server and relay, maintain the customer support website and preconfigured Windows download, and automate verified installer builds and service backups.</p>
            </article>
            <article class="experience-item">
                <h3>Web applications &amp; iOS</h3>
                <p>I build bespoke SvelteKit applications with strict TypeScript, PostgreSQL, and Drizzle, plus native SwiftUI apps on the Apple App Store. Live work includes Day by Word (iPhone, iPad, and web), vincentsawyer.org (my father’s sermon archive, on the web and the App Store), Apologetics (apologetics.page), and this site.</p>
                <a href="/projects#group-apps">Apps &amp; websites <span aria-hidden="true">→</span></a>
            </article>
            <article class="experience-item">
                <h3>Games &amp; realtime systems</h3>
                <p>RiverMind Poker runs no-limit hold’em tables over WebSockets with Rust-trained MCCFR bots, an embedded Rust postflop coaching solver, and end-to-end encrypted table voice.</p>
                <a href="/projects#group-games">Games &amp; poker <span aria-hidden="true">→</span></a>
            </article>
            <article class="experience-item">
                <h3>Product development</h3>
                <p>I plan and build products end to end, from decision records and build plans to tested code, owning each project from the first commit through deployment and operations.</p>
                <a href="/projects">All projects <span aria-hidden="true">→</span></a>
            </article>
            <article class="experience-item">
                <h3>Ubuntu systems administration</h3>
                <p>I administer the shared server: Caddy for HTTPS, dedicated Node, Rust, and Python services under systemd, PostgreSQL 18 with separate least-privilege roles, Docker, and scheduled jobs. Operations include Tailscale access, fail2ban, Lynis audits, and age-encrypted backups with off-site restic copies and isolated restore drills.</p>
            </article>
            <article class="experience-item">
                <h3>Courses, bots &amp; automation</h3>
                <p>I use Python for bots and business automation, TypeScript for scheduled DNS updates, and Bash for deployment glue. The MTG Card Bot connects Discord to Scryfall, while Rust From The Ground Up and C From The Ground Up teach systems programming from first principles through runnable lessons.</p>
                <a href="/projects#group-developer-tools">Courses, bots &amp; templates <span aria-hidden="true">→</span></a>
            </article>
        </div>
    </div>
</section>
<section class="page-section" aria-labelledby="skills-title">
    <div class="section-inner">
        <div class="section-heading">
            <p class="eyebrow">Skills</p>
            <h2 id="skills-title">The tools behind the work.</h2>
        </div>
        <dl class="skills-grid">
            <div><dt>Web applications</dt><dd>SvelteKit 3, Svelte 5, strict TypeScript, Tailwind CSS 4, PostgreSQL 18, Drizzle ORM, Better Auth, semantic HTML, and accessible, script-free server rendering.</dd></div>
            <div><dt>Languages</dt><dd>Rust, TypeScript, Go, Python, Swift, SQL, C, and Bash.</dd></div>
            <div><dt>Rust &amp; realtime systems</dt><dd>Self-hosted RMM server and agent (Axum, Tokio, SQLx, rustls), WebSocket poker table server, Rust MCCFR bot training and postflop coaching solver, and end-to-end encrypted WebRTC voice (SFrame, MLS, mediasoup).</dd></div>
            <div><dt>Python &amp; automation</dt><dd>uv, Ruff, pytest, discord.py, httpx, the Scryfall and Cloudflare APIs, and QuickBooks reconciliation tooling.</dd></div>
            <div><dt>Apple platforms</dt><dd>Swift 6, SwiftUI, WidgetKit, and Xcode for native iPhone and iPad apps live on the Apple App Store and TestFlight.</dd></div>
            <div><dt>Hosting &amp; operations</dt><dd>Ubuntu, Caddy, Node.js, systemd services and timers, Docker, Git with GitHub and Codeberg mirrors, GitHub Actions, and immutable, versioned releases.</dd></div>
            <div><dt>Security &amp; recovery</dt><dd>Least-privilege service and database accounts, Tailscale, fail2ban, Lynis, strict CSP headers, age-encrypted backups, and isolated restore checks.</dd></div>
            <div><dt>Support</dt><dd>RustDesk server and relay, Windows client builds with Authenticode verification, and the customer-facing support flow.</dd></div>
        </dl>
    </div>
</section>
<section class="page-section page-section--quiet" aria-labelledby="approach-title">
    <div class="section-inner profile-grid">
        <div class="section-heading">
            <p class="eyebrow">Working approach</p>
            <h2 id="approach-title">Keep it understandable.</h2>
        </div>
        <article class="prose">
            <p><strong>Choose simple tools deliberately.</strong> I standardize on one web stack and reach for Rust, Python, or Swift when a project calls for compute performance, automation, or native clients. I prefer readable code, explicit schemas, and pages that work without scripts. Dependencies need to justify their ongoing maintenance cost.</p>
            <p><strong>Make security part of the design.</strong> Parameterized queries, escaped output, separate publishing and read-only database roles, and credentials outside the release directory give each component a clear boundary.</p>
            <p><strong>Plan in writing, then own the operating work.</strong> Each project carries its build plan and decision records in the repository. Shipping includes deployment, monitoring, backups, and recovery documentation; I want to understand how a service behaves and how to put it back together.</p>
            <p><strong>Be precise about what is ready.</strong> A working demo, a running service, and a verified recovery are different milestones. I describe the work according to what has actually been done.</p>
            <p>For a website, a custom project, or a work conversation, see <a href="/services">services and pricing</a> or <a href="/contact">get in touch</a>. Source for my public code is on <a href="https://github.com/dunamismax" rel="noopener noreferrer me" target="_blank">GitHub</a> and <a href="https://codeberg.org/dunamismax" rel="noopener noreferrer me" target="_blank">Codeberg</a>.</p>
        </article>
    </div>
</section>
<CallToAction heading="Need this kind of work done?" text="Websites at a flat price, and custom development or IT work by estimate. Email me what you need." />
