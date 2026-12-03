#!/usr/bin/env bash
# Prints resume/resume.html to static/resume.pdf with a headless Chrome or Chromium,
# sets the document information, and refuses a result that is not a tagged,
# two-page, text-based PDF. Needs Chrome or Chromium, exiftool and poppler
# (pdfinfo, pdftotext, pdffonts). Run it after any edit to the résumé:
#   bash resume/build.sh
set -Eeuo pipefail
cd "$(dirname "$0")/.."
browser=${CHROME:-}
for candidate in '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' "$(command -v chromium || true)" "$(command -v chromium-browser || true)" "$(command -v google-chrome || true)"; do
  [[ -n $browser ]] && break
  [[ -n $candidate && -x $candidate ]] && browser=$candidate
done
[[ -n $browser ]] || { echo 'No Chrome or Chromium found; set CHROME to its path.' >&2; exit 1; }
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
"$browser" --headless --disable-gpu --no-pdf-header-footer --generate-pdf-document-outline \
  --print-to-pdf="$out/resume.pdf" "file://$PWD/resume/resume.html" 2>/dev/null
exiftool -q -overwrite_original \
  -Title='Stephen Sawyer - Résumé' -Author='Stephen Sawyer' \
  -Subject='IT Director, Full-Stack Software Engineer, AI Automation and Self-Hosted Infrastructure' \
  -Keywords='IT Director, Full-Stack Software Engineer, Rust, TypeScript, SvelteKit, Python, PostgreSQL, Swift, Go, AI agents, automation, Linux, DevOps, self-hosting, RMM, disaster recovery, help desk, end-to-end encryption' \
  "$out/resume.pdf"
info=$(pdfinfo "$out/resume.pdf")
grep -q '^Pages: *2$' <<<"$info" || { echo 'The résumé is not two pages.' >&2; exit 1; }
grep -q '^Tagged: *yes$' <<<"$info" || { echo 'The PDF is not tagged.' >&2; exit 1; }
# Every font embedded, and the text readable in order from the first line to the last section.
if pdffonts "$out/resume.pdf" | awk 'NR > 2 && $(NF-4) != "yes" { bad = 1 } END { exit !bad }'; then echo 'A font is not embedded.' >&2; exit 1; fi
text=$(pdftotext "$out/resume.pdf" -)
for heading in 'Stephen Sawyer' 'PROFESSIONAL SUMMARY' 'TECHNICAL SKILLS' 'PROFESSIONAL EXPERIENCE' 'SELECTED PROJECTS' 'ADDITIONAL'; do
  grep -qF "$heading" <<<"$text" || { echo "Missing in the extracted text: $heading" >&2; exit 1; }
  text=${text#*"$heading"}
done
install -m 0644 "$out/resume.pdf" static/resume.pdf
echo "Wrote static/resume.pdf ($(wc -c < static/resume.pdf | tr -d ' ') bytes, 2 pages, tagged)."
