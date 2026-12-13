#!/usr/bin/env bash
# Comma-separated API logic files a PR must leave without surviving mutants: every changed file
# under src/domain and src/http, plus the module a changed test is named after
# (test/credit-checks.test.ts is src/domain/credit-checks.ts). Adapters, handlers and config talk
# to AWS or hold constants, and stay out.
set -euo pipefail
base="$1"
cd "$(dirname "$0")/.."
# A deleted test counts too: removing it can leave its source with surviving mutants.
git diff --relative --name-only --diff-filter=AMRD "$base"...HEAD -- src test |
  while read -r f; do
    case "$f" in
      test/*.test.ts)
        stem=$(basename "$f" .test.ts)
        for dir in src/domain src/http; do
          if [ -f "$dir/$stem.ts" ]; then echo "$dir/$stem.ts"; fi
        done
        ;;
      src/domain/*.ts | src/http/*.ts)
        if [ -f "$f" ]; then echo "$f"; fi
        ;;
    esac
  done |
  sort -u | paste -sd, -
