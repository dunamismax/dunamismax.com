import type { PageLoad } from './$types';
export const prerender = true;
export const load: PageLoad = () => ({ meta: { title: 'Contact', description: 'Start a website or ask for an estimate: how to reach Stephen Sawyer by email, Signal, GitHub, or Codeberg.', path: '/contact' } });
