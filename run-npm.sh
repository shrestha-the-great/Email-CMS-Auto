#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"
if [[ ! -x "$ROOT/.node-bin/bin/node" ]]; then
  echo "Local Node not found. Run: ./bootstrap-node.sh"
  exit 1
fi
export PATH="$ROOT/.node-bin/bin:$PATH"
exec npm "$@"
