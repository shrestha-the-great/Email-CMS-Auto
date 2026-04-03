#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"
NODE_VERSION="${NODE_VERSION:-22.14.0}"
DEST=".node-bin"
if [[ -x "$DEST/bin/node" ]]; then
  echo "Node already present at $DEST/bin/node ($("$DEST/bin/node" -v))"
  exit 0
fi
TAR="node-v${NODE_VERSION}-darwin-arm64.tar.gz"
TMP="/tmp/${TAR}"
echo "Downloading Node ${NODE_VERSION} (macOS arm64)…"
curl -fsSL "https://nodejs.org/dist/v${NODE_VERSION}/${TAR}" -o "$TMP"
rm -rf "$DEST"
mkdir -p "$DEST"
tar -xzf "$TMP" -C "$DEST" --strip-components=1
rm -f "$TMP"
echo "Installed: $("$DEST/bin/node" -v)"
