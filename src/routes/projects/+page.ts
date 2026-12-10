import type { PageLoad } from './$types';
export const prerender = true;
export const load: PageLoad = () => ({ meta: { title: 'Work', description: 'Work by Stephen Sawyer: RiverMind Poker, Day by Word, dunamismax.com, and open-source tools and teaching material, all with public source.', path: '/projects' } });
