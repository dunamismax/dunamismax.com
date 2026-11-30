import { pricing, usd } from '#lib/services.ts';
import type { PageLoad } from './$types';
export const prerender = true;
export const load: PageLoad = () => ({ meta: { title: 'Services & pricing', description: `Websites by Stephen Sawyer: ${usd(pricing.build)} to design and build, ${usd(pricing.hosting)} a month to host, with a domain name included. Custom software, automation, self-hosting, and IT work by estimate.`, path: '/services' } });
