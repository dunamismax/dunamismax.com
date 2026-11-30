import type { PageLoad } from './$types';
export const prerender = true;
export const load: PageLoad = () => ({ meta: { title: 'Work', description: 'Work by Stephen Sawyer: live websites you can click through, RiverMind Poker, apps in development, company RustDesk support, monitoring, and backup automation.', path: '/projects' } });
