#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
version=$(node -p "require('./package.json').version")
tag="v$version"
if [[ -n ${1:-} && $1 != "$tag" ]]; then
    echo "Tag $1 does not match $tag" >&2
    exit 1
fi
uuid=keyboard-flags@jackal-kr.github.io
node -e 'const m=require("./"+process.argv[1]+"/metadata.json");
if(m.uuid!==process.argv[1] || m["version-name"]!==process.argv[2]) throw Error("Inconsistent extension metadata")' "$uuid" "$version"
make lint test zip
cd dist
file="$uuid.$tag.zip"
sha256sum "$file" > "$file.sha256"
sha256sum --check "$file.sha256"
