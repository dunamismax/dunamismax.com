<script lang="ts">
    import PagePlate from '#lib/components/PagePlate.svelte';
    let { code }: { code: number } = $props();
    const [heading, message] = $derived(code === 503 ? ['A moment, please.', 'Writing is briefly unavailable. Please try again in a little while.'] : ['That page is not here.', 'The address may have moved, or never existed. Try the home page, the services, or the project list.']);
</script>

<section class="page-hero" aria-labelledby="error-title">
    <div class="hero-background" aria-hidden="true"></div>
    <div class="section-inner page-intro">
        <PagePlate symbol="terminal" />
        <p class="eyebrow">{code}</p>
        <h1 id="error-title">{heading}</h1>
        <p class="lede">{message}</p>
        <div class="hero-actions">
            <a href="/" class="button button-primary">Home</a>
            <a href="/services" class="button button-secondary">Services</a>
            <a href="/projects" class="button button-secondary">Work</a>
        </div>
    </div>
</section>
