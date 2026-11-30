#!/bin/bash
# Builds anyzoom and assembles the release zip in dist/.
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION=$(sed -n 's/^version = "\(.*\)"/\1/p' Cargo.toml | head -1)
NAME="anyzoom-v$VERSION-windows-x64"
OUT=target/x86_64-pc-windows-msvc/release

scripts/build.sh
# webview2-com-sys writes the loader to its build output, not to $OUT itself (see README, Build from source).
LOADER=$(ls "$OUT"/build/webview2-com-sys-*/out/x64/WebView2Loader.dll 2>/dev/null | head -1 || true)
[ -n "$LOADER" ] || { echo "WebView2Loader.dll not found under $OUT/build/webview2-com-sys-*/out/x64" >&2; exit 1; }
rm -rf "dist/$NAME" "dist/$NAME.zip"
mkdir -p "dist/$NAME"
cp "$OUT/anyzoom.exe" "$OUT/anyzoom_vcam.dll" "$LOADER" "dist/$NAME/"
cp scripts/install.ps1 scripts/install.cmd scripts/uninstall.ps1 scripts/uninstall.cmd README.md LICENSE "dist/$NAME/"
(cd dist && python3 -c "import shutil,sys; shutil.make_archive(sys.argv[1], 'zip', '.', sys.argv[1])" "$NAME")
ls -la "dist/$NAME.zip"
