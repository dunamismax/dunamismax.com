// The offer, as the owner settled it on 2026-11-30 and updated on 2026-12-11
// (BUILD.md D-10). This is the one definition behind Home, Services, the footer
// and the site description; change a figure or a term here only with the owner.
export const pricing = {
  /** One-time price to design and build the initial website, feedback and tweaks included. */
  build: 250,
  /** Monthly price for hosting on the owner's server and the domain name. */
  hosting: 10,
  /** The domain name is included when it is available and costs this much or less. */
  domainLimit: 15,
} as const;

export const usd = (amount: number) => '$' + amount;

export const email = 'dunamismax@tutamail.com';
export const mailto = 'mailto:' + email;
/** The same address with a subject line, for "start a project" links. */
export const projectMailto = mailto + '?subject=Project%20inquiry';
