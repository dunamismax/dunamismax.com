<script lang="ts">
    import ProjectCard from '#lib/components/ProjectCard.svelte';
    import CallToAction from '#lib/components/CallToAction.svelte';
    import { projectGroups, allProjects } from '#lib/projects.js';
</script>

<section class="page-hero" aria-labelledby="projects-title">
    <div class="hero-background" aria-hidden="true"></div>
    <div class="section-inner">
        <p class="eyebrow">Work &amp; live demos</p>
        <h1 id="projects-title">Poker software, apps, websites, and open-source tools.</h1>
        <p class="lede">A poker solver and a poker site you can play on, encrypted voice and file transfer, a Bible reading app, and open-source tools and teaching material. The source for every project here is public, and most of it is live, so you can open it and see the work for yourself. I own each project from the first commit through deployment, monitoring, and backups.</p>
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
        <p class="fine-print">This is a portfolio, not a live availability feed. For current service checks, visit <a href="https://status.dunamismax.com" rel="noopener noreferrer" target="_blank">Dunamis Status</a>. Apps marked in development have not been released.</p>
    </div>
</section>
<CallToAction heading="Want something like this?" text="A website at a flat price, or a custom project by estimate. Email me what you need and I’ll reply with a number." />
