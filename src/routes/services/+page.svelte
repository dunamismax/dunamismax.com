<script lang="ts">
    import CallToAction from '#lib/components/CallToAction.svelte';
    import { email, mailto, pricing, projectMailto, usd } from '#lib/services.ts';
</script>

<section class="page-hero" aria-labelledby="services-title">
    <div class="hero-background" aria-hidden="true"></div>
    <div class="section-inner">
        <p class="eyebrow">Services &amp; pricing</p>
        <h1 id="services-title">A finished website for {usd(pricing.build)}. Hosting for {usd(pricing.hosting)} a month.</h1>
        <p class="lede">One flat price to design and build your site, and a small monthly fee to keep it online on my server. For anything bigger or different, I’ll write you an estimate.</p>
        <nav class="section-nav" aria-label="On this page">
            <a href="#website">Website package</a>
            <a href="#custom">Custom projects</a>
            <a href="#hosting">Self-hosting &amp; IT</a>
            <a href="#questions">Questions</a>
        </nav>
    </div>
</section>
<section class="page-section" aria-labelledby="website">
    <div class="section-inner">
        <div class="section-heading">
            <p class="eyebrow">Website package</p>
            <h2 id="website">Two prices, nothing hidden.</h2>
            <p>You pay once for the site and monthly for the hosting. The domain name comes with the build.</p>
        </div>
        <div class="price-grid">
            <article class="price-card price-card--lead">
                <h3 class="price-card__label">Design &amp; build</h3>
                <p class="price-card__figure"><span class="price">{usd(pricing.build)}</span> <span class="price-unit">one time</span></p>
                <p>I build your website from start to finish and keep working on it with you until it’s right.</p>
                <ul class="check-list">
                    <li>Design and construction of your site</li>
                    <li>Your feedback along the way</li>
                    <li>Tweaks until it’s exactly how you want it</li>
                    <li>A domain name, when it’s available for {usd(pricing.domainLimit)} or less</li>
                </ul>
            </article>
            <article class="price-card">
                <h3 class="price-card__label">Hosting</h3>
                <p class="price-card__figure"><span class="price">{usd(pricing.hosting)}</span> <span class="price-unit">a month</span></p>
                <p>Once the site is built, I host it for you on my own server, the same one that runs my own websites.</p>
                <ul class="check-list">
                    <li>Hosted on a server I own and operate</li>
                    <li>HTTPS on your own domain name</li>
                    <li>Monitored, with nightly encrypted backups</li>
                </ul>
            </article>
            <article class="price-card">
                <h3 class="price-card__label">Domain name</h3>
                <p class="price-card__figure"><span class="price price--word">Included</span></p>
                <p>Your web address is part of the {usd(pricing.build)} build. The name has to be available, and it has to cost {usd(pricing.domainLimit)} or less.</p>
                <ul class="check-list">
                    <li>Part of the build price, not an extra</li>
                    <li>Pick the name you want and I’ll check it</li>
                </ul>
            </article>
        </div>
        <div class="hero-actions">
            <a href={projectMailto} class="button button-primary">Start a website</a>
            <a href="/projects" class="button button-secondary">See sites I’ve built</a>
        </div>
    </div>
</section>
<section class="page-section page-section--quiet" aria-labelledby="custom">
    <div class="section-inner">
        <div class="section-heading">
            <p class="eyebrow">Custom projects</p>
            <h2 id="custom">Anything else, by estimate.</h2>
            <p>Not every job is a website. I take on development work of any kind. Tell me what you need and I’ll send you an estimate.</p>
        </div>
        <div class="example-grid">
            <article class="example-card">
                <h3>Web applications</h3>
                <p>Sign-in, databases, dashboards, and admin tools, built on SvelteKit, TypeScript, and PostgreSQL.</p>
                <a href="/projects#status">Dunamis Status <span aria-hidden="true">→</span></a>
            </article>
            <article class="example-card">
                <h3>Replacing an old site</h3>
                <p>Moving a WordPress or aging website to something fast and maintainable, with the same pages and content.</p>
                <a href="/projects#imaging-services">Imaging Services demo <span aria-hidden="true">→</span></a>
            </article>
            <article class="example-card">
                <h3>Automation &amp; scripts</h3>
                <p>Python and TypeScript that take repetitive work off your plate: scheduled jobs, data cleanup, and reports.</p>
                <a href="/projects#dns-automation">Dynamic DNS automation <span aria-hidden="true">→</span></a>
            </article>
            <article class="example-card">
                <h3>Bots &amp; integrations</h3>
                <p>Discord bots and programs that talk to other services’ APIs, with rate limits and caching handled properly.</p>
                <a href="/projects#mtg-card-bot">MTG Card Bot <span aria-hidden="true">→</span></a>
            </article>
            <article class="example-card">
                <h3>Realtime &amp; compute</h3>
                <p>Native Rust engines, WebSocket servers, and end-to-end encrypted voice relays built for low latency and reliability.</p>
                <a href="/projects#feltprep">FeltPrep &amp; RiverMind <span aria-hidden="true">→</span></a>
            </article>
            <article class="example-card">
                <h3>iPhone &amp; iPad apps</h3>
                <p>Swift and SwiftUI apps that share one backend with a website, shipped on the Apple App Store and TestFlight.</p>
                <a href="/projects#day-by-word">Day by Word &amp; iOS apps <span aria-hidden="true">→</span></a>
            </article>
        </div>
    </div>
</section>
<section class="page-section" aria-labelledby="hosting">
    <div class="section-inner">
        <div class="section-heading">
            <p class="eyebrow">Self-hosting &amp; IT</p>
            <h2 id="hosting">Servers and services, set up and looked after.</h2>
            <p>I run my own Ubuntu server and everything on it. I can set up the same kind of thing for you, also by estimate.</p>
        </div>
        <div class="example-grid">
            <article class="example-card">
                <h3>Server setup</h3>
                <p>Ubuntu, Caddy with automatic HTTPS, systemd services, Docker, and PostgreSQL with least-privilege accounts.</p>
            </article>
            <article class="example-card">
                <h3>Backups &amp; recovery</h3>
                <p>Scheduled, encrypted backups kept off the server, with restores that are actually tested.</p>
                <a href="/projects#backups">Server backup &amp; recovery <span aria-hidden="true">→</span></a>
            </article>
            <article class="example-card">
                <h3>Remote support</h3>
                <p>Self-hosted RustDesk, with a download page your customers can use without entering any settings.</p>
                <a href="/projects#rustdesk">RustDesk remote support <span aria-hidden="true">→</span></a>
            </article>
        </div>
    </div>
</section>
<section class="page-section page-section--quiet" aria-labelledby="questions">
    <div class="section-inner">
        <div class="section-heading">
            <p class="eyebrow">Questions</p>
            <h2 id="questions">The short answers.</h2>
        </div>
        <div class="faq">
            <details>
                <summary>What does the {usd(pricing.build)} cover?</summary>
                <p>Building the site: the design, the construction, your feedback, and the tweaks it takes to get it exactly how you want it. It covers the initial site, from nothing to finished.</p>
            </details>
            <details>
                <summary>What does the {usd(pricing.hosting)} a month cover?</summary>
                <p>Hosting. After the site is built, I keep it online on my own server, with HTTPS on your domain name.</p>
            </details>
            <details>
                <summary>Is the domain name really included?</summary>
                <p>Yes, in the {usd(pricing.build)} build, as long as the name is available and costs {usd(pricing.domainLimit)} or less. If the name you want costs more than that, tell me and we’ll talk it through first.</p>
            </details>
            <details>
                <summary>Where is my site hosted?</summary>
                <p>On a server I own and operate myself, not a rented account at a big hosting company. It is the same server that runs this site and the others in <a href="/projects">my portfolio</a>.</p>
            </details>
            <details>
                <summary>Do you do work that isn’t a website?</summary>
                <p>Yes. Applications, automation, bots, servers, and IT work are all fair game. Those are priced by estimate instead of a flat rate.</p>
            </details>
            <details>
                <summary>How do I get started?</summary>
                <p>Email <a href={mailto} rel="me">{email}</a> and tell me what you need. I’ll reply with the price for a website, or an estimate for anything else.</p>
            </details>
        </div>
    </div>
</section>
<CallToAction heading="Ready when you are." text="Tell me about the site or the project. I’ll reply with the price for a website, or an estimate for anything else." />
