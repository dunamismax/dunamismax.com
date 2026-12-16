<script lang="ts">
    import PagePlate from '#lib/components/PagePlate.svelte';
    import ProjectCard from '#lib/components/ProjectCard.svelte';
    import CallToAction from '#lib/components/CallToAction.svelte';
    import { projectGroups, allProjects } from '#lib/projects.js';
</script>

<section class="page-hero" aria-labelledby="projects-title">
    <div class="hero-background" aria-hidden="true"></div>
    <div class="section-inner page-intro">
        <PagePlate symbol="layers" />
        <p class="eyebrow">Work &amp; live demos</p>
        <h1 id="projects-title">Self-hosted software, apps, websites, and open-source courses.</h1>
        <p class="lede">A self-hosted RMM written from scratch in Rust, a live poker site and iPhone app, a Bible reading app, my father’s sermon archive, and free Rust and C courses alongside open-source tools. Every project here has public source on GitHub except vincentsawyer.org, my father’s ministry site, whose source stays private; most of it is live so you can open it and see the work for yourself. I own each project from the first commit through deployment and backups.</p>
        <ul class="hero-summary" aria-label="Project summary">
            <li>{allProjects.length} projects</li>
            <li>{projectGroups.length} areas of work</li>
            <li>Public source</li>
        </ul>
        <nav class="section-nav" aria-label="Project categories">
            {#each projectGroups as group (group.id)}<a href={'#' + group.id}>{group.title}</a>{/each}
        </nav>
    </div>
</section>
<section class="page-section">
    <div class="section-inner">
        {#each projectGroups as group (group.id)}
            <section class="project-group" aria-labelledby={group.id}>
                <header class="project-group__heading">
                    <h2 id={group.id}>{group.title}</h2>
                    <p>{group.summary}</p>
                </header>
                <ul class="card-list card-list--projects">
                    {#each group.projects as project (project.id)}<ProjectCard {project} />{/each}
                </ul>
            </section>
        {/each}
        <p class="fine-print">This is a portfolio, not a live availability feed. Projects marked in development are actively built in public and not yet released for general use.</p>
    </div>
</section>
<CallToAction heading="Want something like this?" text="A website at a flat price, or a custom project by estimate. Email me what you need and I’ll reply with a number." />
