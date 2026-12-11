import { pricing, usd } from './services.js';
export function configuration(env: NodeJS.ProcessEnv) {
  const mode = env.APP_ENV ?? 'production';
  if (!['local', 'test', 'production'].includes(mode)) throw new Error('Invalid APP_ENV');
  const origin = env.APP_URL ?? 'https://dunamismax.com';
  const url = new URL(origin);
  if (url.origin !== origin || url.username || url.password || (mode === 'production' && url.protocol !== 'https:') || !['https:', 'http:'].includes(url.protocol)) throw new Error('Invalid canonical origin');
  return { origin, production: mode === 'production', description: `Stephen Sawyer: web designer, developer, and self-hoster. Websites for ${usd(pricing.build)} to build and ${usd(pricing.hosting)} a month for hosting and a domain, plus custom software, automation, and IT work by estimate, on Ubuntu infrastructure I run myself.` };
}
export const config = configuration(process.env);
