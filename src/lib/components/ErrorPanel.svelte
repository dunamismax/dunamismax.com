<script lang="ts">
    import PagePlate from '#lib/components/PagePlate.svelte';
</script>

<section class="page-hero" aria-labelledby="error-title">
    <div class="hero-background" aria-hidden="true"></div>
    <div class="section-inner page-intro">
        <PagePlate symbol="terminal" />
        <p class="eyebrow">404</p>
        <h1 id="error-title">That page is not here.</h1>
        <p class="lede">The address may have moved, or never existed. Try the home page, the services, or the project list.</p>
        <div class="hero-actions">
            <a href="/" class="button button-primary">Home</a>
            <a href="/services" class="button button-secondary">Services</a>
            <a href="/projects" class="button button-secondary">Work</a>
        </div>
    </div>
</section>
