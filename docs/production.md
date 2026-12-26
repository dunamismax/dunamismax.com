# Production

Consult the current host contract in `ubuntu-vm-backup/docs/web-platform.md`.
Only the host operator can activate a release. Keep DNS, certificates and
shared services under their existing management. No site process, private
configuration, database or listening port is required.

## Prepare

Verify owner authorization, a clean main checkout, identical GitHub and Codeberg
tips, a fresh backup and an isolated restore. Run `make verify` and the dependency
audit. On the host fast-forward the checkout as its owner. The operator reviews
the exact commit’s Caddy fragment and stages it in the shared tool’s root-owned
review directory. Set `sha` to the reviewed full commit.

```sh
/usr/local/sbin/web-release build dunamismax.com "$sha"
with-deploy-lock /usr/local/sbin/web-release activate dunamismax.com "$sha"
```

The build runs outside the lock as `web-build` using an archive and the pinned
toolchain. `bash deploy/build-static FULL_SHA /absolute/new-release` checks the
tool versions, installs frozen dependencies, checks types and tests, and builds
the release. Only reviewed static files and `version.txt` enter `build/`.
Both `REVISION` and `build/version.txt` contain the full SHA and one newline.

Require the shared tool’s candidate probes, Caddy validation, atomic activation
and live probes. Caddy reads `/srv/www/dunamismax.com/current/build` only.
Before activation a failure leaves the existing site serving. After activation
fix forward with a new commit. Never repoint the link to an old release.

## Verify

Compare the live link, revision marker and public content with the reviewed
release. From the tested source checkout run the HTTPS suite and confirm the
www redirect retains the path and query.

```sh
TEST_BASE_URL=https://dunamismax.com TEST_REVISION="$sha" pnpm run test:http
curl -sSI 'https://www.dunamismax.com/projects?q=sample'
curl -fsS https://dunamismax.com/resume.pdf | cmp - static/resume.pdf
```

The 410 responses cover `/blog`, its descendants and `/feed.xml`. Unknown
paths and the obsolete readiness endpoint return 404. Monitor actual page
content and `/version.txt`. Check log filtering with synthetic data. Record
the release evidence separately in BUILD.md, including host monitoring and
post-release backup, mirror and isolated application recovery checks.
