import type { PageLoad } from './$types';
export const prerender = true;
export const load: PageLoad = () => ({ meta: { title: 'Work', description: 'Work by Stephen Sawyer: OwnRMM, RiverMind Poker, Rust From The Ground Up, Day by Word, C From The Ground Up, dunamismax.com, and open-source tools, all with public source on GitHub.', path: '/projects' } });
