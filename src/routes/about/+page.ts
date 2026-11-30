import type { PageLoad } from './$types';
export const prerender = true;
export const load: PageLoad = () => ({ meta: { title: 'About', description: 'Stephen Sawyer’s résumé: web design, SvelteKit and TypeScript development, a poker table server, Swift apps, company remote support, and Ubuntu systems administration.', path: '/about' } });
