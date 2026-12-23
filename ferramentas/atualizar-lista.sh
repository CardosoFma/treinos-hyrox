#!/bin/bash
# Coloca em figuras.js e sw.js os dados das figuras geradas (figuras/*.json)
cd "$(dirname "$0")/.." || exit 1
d=""; n=""
for f in figuras/*.json; do b=$(basename "$f" .json); d="$d
    $b: $(cat "$f"),"; n="$n'$b', "; done
D="$d
  " N="${n%, }" perl -0pi -e 's/const FIGS = \{.*?\n?\s*\};/const FIGS = {$ENV{D}};/s; s/const NOMES = \[.*?\];/const NOMES = [$ENV{N}];/s' figuras.js sw.js
