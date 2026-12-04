import type { PageLoad } from './$types';
export const prerender = true;
export const load: PageLoad = () => ({ meta: { title: 'Work', description: 'Work by Stephen Sawyer: the FeltPrep poker solver, RiverMind Poker, HollerKey encrypted voice, Day by Word, FileFerry, and open-source tools and teaching material, all with public source.', path: '/projects' } });
