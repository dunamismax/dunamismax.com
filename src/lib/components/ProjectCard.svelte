<script lang="ts">
    import Icon, { type paths } from './Icon.svelte';
    import type { Project } from '../projects.js';
    let { project }: { project: Project } = $props();
    const symbols: Record<string, keyof typeof paths> = {
        ownrmm: 'server',
        'rivermind-poker': 'cards',
        'day-by-word': 'book',
        'vincent-sawyer': 'book',
        apologetics: 'book',
        'personal-website': 'layers',
        'rust-from-the-ground-up': 'terminal',
        'c-from-the-ground-up': 'code',
        'mtg-card-bot': 'cards',
        'go-web-server': 'window',
    };
    const symbol = $derived(symbols[project.id] ?? 'code');
</script>

<li>
    <article class={project.highlight ? 'project-card project-card--featured' : 'project-card'} id={project.id}>
        <div class="project-card__head">
            <Icon name={symbol} />
            <h3 class="project-card__name">{project.name}</h3>
            <span class={'project-status project-status--' + project.tone}>{project.status}</span>
        </div>
        <p class="project-card__role">{project.role}</p>
        <p class="project-card__tagline">{project.tagline}</p>
        <p class="project-card__detail">{project.detail}</p>
        <div class="project-card__foot">
            <div class="project-card__stack">{#each project.stack as tool (tool)}<span class="stack-chip">{tool}</span>{/each}</div>
            {#if project.links.length > 0}
                <div class="project-card__links">{#each project.links as link (link.href)}<a href={link.href} rel="noopener noreferrer" target="_blank" aria-label={`${project.name}: ${link.label}`}>{link.label} <span aria-hidden="true">↗</span></a>{/each}</div>
            {:else if project.note}
                <span class="project-card__note">{project.note}</span>
            {/if}
        </div>
    </article>
</li>
