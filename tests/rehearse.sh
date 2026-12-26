#!/usr/bin/env bash
set -euo pipefail
work=$(mktemp -d)
trap 'if [[ -n ${pid:-} ]]; then kill "$pid" 2>/dev/null || true; wait "$pid" || true; fi; rm -rf "$work"' EXIT
sha=$(git rev-parse HEAD)
bash deploy/build-static "$sha" "$work/release"
cmp "$work/release/REVISION" "$work/release/build/version.txt"
cmp static/resume.pdf "$work/release/build/resume.pdf"
[[ -z $(find "$work/release" -type l) ]]
[[ $(find "$work/release" -type f | wc -l) -eq 13 ]]

# Use the real fragment with loopback addresses, a disposable root and a private log.
{
    printf '{\n admin off\n persist_config off\n}\n'
    sed -e 's/^www.dunamismax.com {/http:\/\/127.0.0.1:54312 {/' \
        -e 's/^dunamismax.com {/http:\/\/127.0.0.1:54311 {/' \
        -e "s|/srv/www/dunamismax.com/current/build|$work/release/build|" \
        -e "s|/var/log/caddy/dunamismax-access.log|$work/access.log|" deploy/Caddyfile
} > "$work/Caddyfile"
caddy run --config "$work/Caddyfile" >"$work/caddy.log" 2>&1 &
pid=$!
base=http://127.0.0.1:54311
for _ in {1..60}; do
    kill -0 "$pid" || { cat "$work/caddy.log"; exit 1; }
    if curl -fs "$base/version.txt" > "$work/version"; then break; fi
    sleep 0.1
done
cmp "$work/version" "$work/release/REVISION"
TEST_BASE_URL=$base TEST_REVISION=$sha pnpm run test:http
[[ $(curl -sS -o /dev/null -w '%{http_code} %{redirect_url}' 'http://127.0.0.1:54312/projects?q=sample') == '301 https://dunamismax.com/projects?q=sample' ]]
curl -fsS -o /dev/null -H 'Referer: https://example.org/test-marker' "$base/projects?test-marker"
grep -q '"status":200' "$work/access.log"
if grep -Eq 'test-marker|"uri":|"headers":|"resp_headers":' "$work/access.log"; then
    echo 'Access log contains sensitive request or response fields' >&2
    exit 1
fi
