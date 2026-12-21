#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION=$(python3 -c "import json;print(json.load(open('extension/manifest.json'))['version'])")
mkdir -p dist
OUT="dist/ZkrApp-v${VERSION}.zip"
rm -f "$OUT"
(cd extension && zip -r -q "../$OUT" . -x "*.DS_Store")
echo "Creado $OUT"
