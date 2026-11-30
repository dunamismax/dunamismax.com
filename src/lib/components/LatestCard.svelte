<script lang="ts">
    import type { Post } from '../posts.js';
    import { shortDate, readingMinutes } from '../text.js';
    let { latest, postCount }: { latest: Post | null; postCount: number | null } = $props();
</script>

{#if latest}<a href={'/blog/' + latest.slug} class="latest-card">
<span class="latest-card__kicker">Latest post</span><span class="latest-card__title">{latest.title}</span>
<span class="latest-card__meta"><time datetime={latest.published_at.toISOString().slice(0,10)}>{shortDate(latest.published_at)}</time> · {readingMinutes(latest.body)} min read</span>
{#if latest.excerpt}<span class="latest-card__description">{latest.excerpt}</span>{/if}
</a>{:else}<a href="/blog" class="latest-card latest-card--empty"><span class="latest-card__kicker">Blog</span>
<span class="latest-card__title">{postCount === 0 ? 'Build notes are on the way.' : 'Build logs and server notes.'}</span>
<span class="latest-card__description">{postCount === 0 ? 'No posts yet. This is where I’ll share decisions and lessons from the systems I build and run.' : 'Read the latest writing on the blog.'}</span></a>{/if}
