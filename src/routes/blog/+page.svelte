<script lang="ts">
    import PagePlate from '#lib/components/PagePlate.svelte';
    import { shortDate, readingMinutes } from '#lib/text.ts';
    import type { PageProps } from './$types';
    let { data }: PageProps = $props();
    const { page, pages, items } = $derived(data);
</script>

<section class="page-hero" aria-labelledby="blog-title">
    <div class="hero-background" aria-hidden="true"></div>
    <div class="section-inner page-intro">
        <PagePlate symbol="book" />
        <p class="eyebrow">Blog</p>
        <h1 id="blog-title">Notes from shipping software.</h1>
        <p class="lede">Build logs, design notes, and server notes from OwnRMM, SvelteKit web apps, a live poker table server, and self-hosted operations.</p>
    </div>
</section>
<section class="page-section"><div class="section-inner">
{#if items.length === 0}<section class="empty-state" aria-labelledby="empty-title"><p class="eyebrow">No posts yet.</p><h2 id="empty-title">Nothing published yet.</h2><p>Posts will appear here and in the RSS feed once they are published.</p><a href="/projects" class="section-link">Browse my work</a></section>{:else}<ul class="card-list">{#each items as item (item.slug)}<li><a href={'/blog/' + item.slug} class="post-card"><span class="post-card__meta"><time datetime={item.published_at.toISOString().slice(0,10)}>{shortDate(item.published_at)}</time> · {readingMinutes(item.body)} min read</span><h2 class="post-card__title">{item.title}</h2>{#if item.excerpt}<span class="post-card__description">{item.excerpt}</span>{/if}</a></li>{/each}</ul>{/if}
{#if pages > 1}<nav class="pagination" aria-label="Blog pages">{#if page > 1}<a href={'/blog' + (page > 2 ? '?page=' + (page - 1) : '')} class="section-link">Newer posts</a>{/if}<span>Page {page} of {pages}</span>{#if page < pages}<a href={'/blog?page=' + (page + 1)} class="section-link">Older posts</a>{/if}</nav>{/if}
</div></section>
