<script lang="ts">
    import { projectMailto } from '../services.js';
    let { heading = 'Have something in mind?', text = 'A website, an app, a script, a server. Email me what you need and I’ll reply with a price or an estimate.' }: { heading?: string; text?: string } = $props();
</script>

<section class="cta-band" aria-labelledby="cta-title">
    <div class="section-inner">
        <div class="cta-panel">
            <div>
                <p class="eyebrow">Start a project</p>
                <h2 id="cta-title">{heading}</h2>
                <p>{text}</p>
            </div>
            <div class="hero-actions">
                <a href={projectMailto} class="button button-primary">Email Stephen</a>
                <a href="/contact" class="button button-secondary">Other ways to reach me</a>
            </div>
        </div>
    </div>
</section>
