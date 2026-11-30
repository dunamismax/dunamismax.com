import type { PageLoad } from './$types';
export const prerender = true;
export const load: PageLoad = () => ({ meta: { title: 'About', description: 'Stephen Sawyer’s experience and skills in SvelteKit web development, a poker table server, Swift apps, company remote support, and Ubuntu systems administration.', path: '/about' } });
