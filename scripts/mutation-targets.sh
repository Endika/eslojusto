#!/usr/bin/env bash
# Comma-separated logic files a PR must leave without surviving mutants: every changed
# source file plus the source file behind every changed test. Components, page scripts,
# copy, translations and prose are covered by the e2e and copy tests instead and stay out,
# and so does any other file that touches the DOM: its pure logic lives in a module of its own.
# A section's form.ts, which reads the form into a request, and its main.ts, which wires the
# form to the engine and the result, are also left to the e2e tests.
# A source or test file whose only change, renames followed, is in its import and re-export
# lines is left out too: a moved module brings no new mutant to the files that import it.
set -euo pipefail
base="$1"
strip_imports() {
  perl -0pe 's/^(?:import|export)(?:\s+type)?\s+(?:[\w\$]+\s*,?\s*)?(?:\{[^}]*\}|\*\s*(?:as\s+[\w\$]+)?)?\s*from\s*[\x27"][^\x27"]*[\x27"];?\n//gm; s/^import\s*[\x27"][^\x27"]*[\x27"];?\n//gm'
}
only_imports() {
  cmp -s <(git show "$base:$1" | strip_imports) <(strip_imports <"$2")
}
# A deleted test counts too: removing it can leave its source with surviving mutants.
git diff --name-status -M --diff-filter=AMRD "$base"...HEAD -- src tests |
  while IFS=$'\t' read -r status old new; do
    f=${new:-$old}
    case "$f" in
      tests/*.test.ts | tests/*.test.tsx)
        case "$status" in M | R*) only_imports "$old" "$f" && continue ;; esac
        stem="src/${f#tests/}"
        stem="${stem%.test.ts*}"
        # Event.restore.test.ts belongs to Event.ts: drop dotted parts until a source exists.
        while :; do
          src=""
          for ext in .ts .tsx; do [ -f "$stem$ext" ] && src="$stem$ext"; done
          if [ -n "$src" ]; then echo "$src"; break; fi
          case "$(basename "$stem")" in *.*) stem="${stem%.*}" ;; *) break ;; esac
        done
        ;;
      *)
        [ -f "$f" ] || continue
        case "$status" in M | R*) only_imports "$old" "$f" && continue ;; esac
        echo "$f"
        ;;
    esac
  done |
  grep -E '^src/.*\.tsx?$' |
  grep -vE '\.d\.ts$|/(form|main)\.ts$|^src/(components|content|i18n|layouts|pages|prose|scripts|styles|views)/' |
  while read -r f; do
    # Comments are dropped first: prose such as «… a document.» must not take a file out.
    sed -E -e '/^[[:space:]]*(\/\/|\/\*|\*)/d' -e 's#[[:space:]]//.*$##' "$f" |
      grep -E '(^|[^.[:alnum:]_$])(document|window)\.|querySelector|addEventListener' >/dev/null ||
      echo "$f"
  done |
  sort -u | paste -sd, -
