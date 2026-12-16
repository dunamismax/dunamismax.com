<script lang="ts">
    import StackDiagram from '#lib/components/StackDiagram.svelte';
    import ProjectCard from '#lib/components/ProjectCard.svelte';
    import LatestCard from '#lib/components/LatestCard.svelte';
    import Icon from '#lib/components/Icon.svelte';
    import CallToAction from '#lib/components/CallToAction.svelte';
    import { featuredProjects, allProjects } from '#lib/projects.js';
    import { email, mailto, pricing, usd } from '#lib/services.ts';
    import type { PageProps } from './$types';
    let { data }: PageProps = $props();
    const { latest, postCount } = $derived(data);
</script>

<section class="hero-section" aria-labelledby="home-title">
    <div class="hero-background" aria-hidden="true"></div>
    <div class="section-inner hero-grid">
        <div class="hero-copy">
            <p class="eyebrow">Websites · Software · Hosting</p>
            <h1 id="home-title"><span>Your website,</span> <span>designed, built,</span> <span>and hosted</span> <span class="accent-text">by one person.</span></h1>
            <p class="lede">I’m Stephen Sawyer. I design and build websites by hand, then host them on my own server. A new site is <strong>{usd(pricing.build)}</strong> to build and <strong>{usd(pricing.hosting)} a month</strong> for hosting and a domain name.</p>
            <div class="hero-actions">
                <a href="/services" class="button button-primary">See pricing <Icon name="arrow" /></a>
                <a href="/projects" class="button button-secondary">View my work <Icon name="diagonal" /></a>
            </div>
            <p class="fine-print"><Icon name="mail" /> Or email me at <a href={mailto} rel="me">{email}</a>.</p>
        </div>
        <StackDiagram />
    </div>
</section>
<section class="signal-bar" aria-label="At a glance">
    <div class="section-inner">
        <dl class="signal-grid">
            <div class="signal-card"><dt><Icon name="globe" />Online now</dt><dd>Nine public websites</dd></div>
            <div class="signal-card"><dt><Icon name="layers" />Portfolio</dt><dd>{allProjects.length} public projects</dd></div>
            <div class="signal-card"><dt><Icon name="briefcase" />Experience</dt><dd>Eleven years in IT</dd></div>
            <div class="signal-card"><dt><Icon name="server" />Hosting</dt><dd>A server I run myself</dd></div>
        </dl>
    </div>
</section>
<section class="page-section" aria-labelledby="services-title">
    <div class="section-inner">
        <div class="section-heading section-heading--split">
            <div>
                <p class="eyebrow">What I do</p>
                <h2 id="services-title">Three ways I can help.</h2>
            </div>
            <p>A flat price for a website, and an estimate for everything else. One person does the work, and you talk to that person.</p>
        </div>
        <div class="service-grid">
            <article class="service-card">
                <span class="icon-badge"><Icon name="window" /></span>
                <h3>Websites</h3>
                <p>A clean, fast website for your business, church, or project, built around what you need it to say and tweaked until you’re happy with it.</p>
                <p class="service-card__price">{usd(pricing.build)} to build · {usd(pricing.hosting)} a month for hosting &amp; domain</p>
                <a href="/services#website" class="section-link">Website pricing</a>
            </article>
            <article class="service-card">
                <span class="icon-badge"><Icon name="code" /></span>
                <h3>Custom software</h3>
                <p>Web applications, databases, automation, bots, and iPhone apps. If a website isn’t the right shape for the job, I’ll build what is.</p>
                <p class="service-card__price">By estimate</p>
                <a href="/services#custom" class="section-link">Custom projects</a>
            </article>
            <article class="service-card">
                <span class="icon-badge"><Icon name="server" /></span>
                <h3>Self-hosting &amp; IT</h3>
                <p>Servers, self-hosted services, backups, monitoring, and remote support, set up carefully and kept running.</p>
                <p class="service-card__price">By estimate</p>
                <a href="/services#hosting" class="section-link">Hosting &amp; IT work</a>
            </article>
        </div>
        <aside class="package-row" aria-labelledby="offer-title">
            <div>
                <p class="eyebrow">Flat price</p>
                <h2 id="offer-title">The website package</h2>
                <ul class="check-list">
                    <li>Designed and built for you, start to finish</li>
                    <li>Your feedback and tweaks until it’s exactly how you want it</li>
                    <li>Hosted on my own server, with HTTPS</li>
                </ul>
                <a href="/services#website" class="section-link">See what’s included</a>
            </div>
            <div>
                <dl class="offer-card__prices">
                    <div><dt>Design &amp; build</dt><dd><span class="price">{usd(pricing.build)}</span> <span class="price-unit">one time</span></dd></div>
                    <div><dt>Hosting &amp; domain</dt><dd><span class="price">{usd(pricing.hosting)}</span> <span class="price-unit">a month</span></dd></div>
                    <div><dt>Domain name</dt><dd><span class="price price--word">Included</span><span class="price-unit">*</span></dd></div>
                </dl>
                <p class="offer-card__note">* The domain name must be available and cost {usd(pricing.domainLimit)} or less.</p>
            </div>
        </aside>
    </div>
</section>
<section class="page-section page-section--quiet" aria-labelledby="process-title">
    <div class="section-inner">
        <div class="section-heading">
            <p class="eyebrow">How it works</p>
            <h2 id="process-title">From first email to live website.</h2>
        </div>
        <ol class="step-list">
            <li><h3>Tell me what you need</h3><p>Email me what the site is for, the pages you have in mind, and the domain name you’d like.</p></li>
            <li><h3>I build it</h3><p>I design and build the site, then show it to you so you can look it over.</p></li>
            <li><h3>You give feedback</h3><p>Tell me what to change. I keep making tweaks until it’s exactly how you want it.</p></li>
            <li><h3>It goes live</h3><p>Your site goes live on your domain, and I handle hosting and the domain name on my server for {usd(pricing.hosting)} a month.</p></li>
        </ol>
    </div>
</section>
<section class="page-section" aria-labelledby="featured-title">
    <div class="section-inner">
        <div class="section-heading section-heading--split">
            <div>
                <p class="eyebrow">Selected work</p>
                <h2 id="featured-title">Live work you can click through.</h2>
            </div>
            <p>Work I built, led by OwnRMM alongside live sites, apps, and open-source courses you can open and judge for yourself. All of it has public source on GitHub except vincentsawyer.org, my father’s ministry site.</p>
        </div>
        <ul class="card-list card-list--projects">
            {#each featuredProjects as project (project.id)}<ProjectCard {project} />{/each}
        </ul>
        <p class="section-foot"><a href="/projects" class="section-link">See all {allProjects.length} projects by area of work</a></p>
    </div>
</section>
<section class="page-section" aria-labelledby="profile-title">
    <div class="section-inner split-grid">
        <div>
            <p class="eyebrow">Who you’ll work with</p>
            <h2 id="profile-title">One person, from the design to the server.</h2>
            <p class="split-grid__text">I’m an IT director and full-stack developer with eleven years in IT support, medical imaging systems, VoIP, and web development. I build with SvelteKit, TypeScript, Rust, and PostgreSQL, and reach for Python and Swift when a project calls for them.</p>
            <p class="split-grid__text">On Ubuntu infrastructure I operate myself, I run nine public websites, one development preview, a live poker table server, an encrypted voice relay, company-wide RustDesk support, and encrypted backups — while building OwnRMM in Rust alongside two native iPhone and iPad apps live on the Apple App Store.</p>
            <p class="split-grid__text">I also take on custom work of any kind: web applications, automation, bots, apps, servers, and IT. Tell me what you need and I’ll send you an estimate.</p>
            <ul class="stack-row" aria-label="Primary stack">
                <li class="stack-chip stack-chip--strong">Rust</li>
                <li class="stack-chip stack-chip--strong">SvelteKit</li>
                <li class="stack-chip stack-chip--strong">TypeScript</li>
                <li class="stack-chip stack-chip--strong">PostgreSQL</li>
                <li class="stack-chip">Python</li>
                <li class="stack-chip">Swift</li>
                <li class="stack-chip">Tailwind CSS</li>
                <li class="stack-chip">Drizzle</li>
                <li class="stack-chip">Ubuntu</li>
                <li class="stack-chip">Caddy</li>
                <li class="stack-chip">Docker</li>
            </ul>
            <div class="hero-actions">
                <a href="/about" class="button button-secondary">Read my résumé</a>
            </div>
        </div>
        <aside class="hero-aside" aria-label="From the blog">
            <LatestCard {latest} {postCount} />
            <p class="fine-print">Code lives on <a href="https://github.com/dunamismax" rel="noopener noreferrer me" target="_blank">GitHub</a> and mirrors to <a href="https://codeberg.org/dunamismax" rel="noopener noreferrer me" target="_blank">Codeberg</a>.</p>
        </aside>
    </div>
</section>
<CallToAction />
