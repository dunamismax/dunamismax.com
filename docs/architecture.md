# Architecture

SvelteKit prerenders every page at build time. The root layout sets
`prerender = true`, `csr = false` and extensionless paths without trailing slashes.
The server-side layout computes the stylesheet fingerprint while building. The
production origin is pinned to https://dunamismax.com by the release script.
The shared layout emits canonical, Open Graph and Twitter metadata only for
content pages. The error page omits these tags and requests no indexing.

Tailwind CSS compiles the hand-written stylesheet without preflight. Preserve
the light and dark palettes, skip link, active navigation state and native FAQ
controls. The brand and page illustrations are inline decorative SVG. Their IDs
must stay unique within each page.

## HTTP policy

`deploy/Caddyfile` accepts GET and HEAD and returns 405 with Allow for other
methods. The www host permanently redirects to the apex with the original path
and query. The apex serves an explicit list of pages and assets. Missing paths
use the prerendered error page with status 404. Retired paths have a dedicated
410 response. Both are uncached and excluded from indexing.

Pages and errors use no-store. The stylesheet, manifest, crawler rules and
résumé revalidate after five minutes. The icon caches for a day. The revision
marker uses no-cache. Caddy applies the content security policy, framing,
transport, permissions, MIME and referrer headers. Access logs omit the URI,
request headers and response headers.

Add files deliberately to the build allowlist, Caddy routing and HTTP tests.
The release contains no source, executable application, client bundle,
framework data files, database, environment files or symlinks.
