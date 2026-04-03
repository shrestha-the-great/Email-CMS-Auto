#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/standalone"
PORT="${PORT:-8765}"
echo "Email template builder: http://localhost:${PORT}"
echo "Press Ctrl+C to stop."
exec python3 -m http.server "${PORT}"
