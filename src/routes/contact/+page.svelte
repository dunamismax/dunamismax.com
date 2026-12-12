<script lang="ts">
    import PagePlate from '#lib/components/PagePlate.svelte';
    import { email, mailto, pricing, projectMailto, usd } from '#lib/services.ts';
</script>

<section class="page-hero" aria-labelledby="contact-title">
    <div class="hero-background" aria-hidden="true"></div>
    <div class="section-inner page-intro">
        <PagePlate symbol="mail" />
        <p class="eyebrow">Contact</p>
        <h1 id="contact-title">Tell me what you need.</h1>
        <p class="lede">Email is the best place to start. I’ll reply with the price for a website, or an estimate for anything else.</p>
        <ul class="hero-summary" aria-label="What I take on">
            <li>Websites from {usd(pricing.build)}</li>
            <li>Custom projects by estimate</li>
            <li>Self-hosting &amp; IT work</li>
        </ul>
    </div>
</section>
<section class="page-section" aria-labelledby="start-title">
    <div class="section-inner">
        <div class="contact-lead">
            <div>
                <h2 id="start-title">Start with an email.</h2>
                <p>A few sentences is plenty. If you’re not sure what you need yet, say so and we’ll work it out.</p>
                <a class="contact-lead__email" href={mailto} rel="me">{email}</a>
                <div class="hero-actions">
                    <a href={projectMailto} class="button button-primary">Write the email</a>
                    <a href="/services" class="button button-secondary">See pricing first</a>
                </div>
            </div>
            <div>
                <h3>Helpful to include</h3>
                <ul class="check-list">
                    <li>What the website or project is for</li>
                    <li>The pages or features you have in mind</li>
                    <li>A domain name you’d like, if you have one in mind</li>
                    <li>A site or two you like the look of</li>
                </ul>
            </div>
        </div>
    </div>
</section>
<section class="page-section page-section--quiet" aria-labelledby="elsewhere-title">
    <div class="section-inner">
        <div class="section-heading">
            <p class="eyebrow">Other ways to reach me</p>
            <h2 id="elsewhere-title">Private, or in public.</h2>
            <p>Signal works well for direct outreach, and GitHub or Codeberg are the right places for public discussion around code.</p>
        </div>
        <div class="contact-grid contact-grid--three">
            <article class="contact-card">
                <h3 class="contact-card__title">Signal</h3>
                <a class="contact-card__value" href="https://signal.me/#eu/ohSycFRzUEPZzCEifM1UVelp9pdBfmOPoSHItfUsK1PqosRCQSBBEIsqRq2krmph" rel="noopener noreferrer me" target="_blank">Message me on Signal</a>
                <p class="contact-card__detail">For direct, end-to-end encrypted messages when email is not the right fit.</p>
            </article>
            <article class="contact-card">
                <h3 class="contact-card__title">GitHub</h3>
                <a class="contact-card__value" href="https://github.com/dunamismax" rel="noopener noreferrer me" target="_blank">github.com/dunamismax</a>
                <p class="contact-card__detail">Public discussion around code, issues, and pull requests across the projects on this site.</p>
            </article>
            <article class="contact-card">
                <h3 class="contact-card__title">Codeberg</h3>
                <a class="contact-card__value" href="https://codeberg.org/dunamismax" rel="noopener noreferrer me" target="_blank">codeberg.org/dunamismax</a>
                <p class="contact-card__detail">A mirror of my public source.</p>
            </article>
            <article class="contact-card">
                <h3 class="contact-card__title">Reddit</h3>
                <a class="contact-card__value" href="https://www.reddit.com/user/DunamisMax/" rel="noopener noreferrer me" target="_blank">u/DunamisMax</a>
                <p class="contact-card__detail">Where I discuss self-hosting and Magic: The Gathering.</p>
            </article>
            <article class="contact-card">
                <h3 class="contact-card__title">Site source</h3>
                <a class="contact-card__value" href="https://github.com/dunamismax/dunamismax.com" rel="noopener noreferrer me" target="_blank">dunamismax/dunamismax.com</a>
                <p class="contact-card__detail">The source for this site is public. Issues and pull requests are welcome.</p>
            </article>
        </div>
    </div>
</section>
