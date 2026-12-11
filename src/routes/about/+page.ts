import type { PageLoad } from './$types';
export const prerender = true;
export const load: PageLoad = () => ({ meta: { title: 'About', description: 'Stephen Sawyer’s résumé: web design, SvelteKit and TypeScript development, OwnRMM in Rust, a live poker table server, Swift apps, company remote support, and Ubuntu systems administration.', path: '/about' } });
