#!/usr/bin/env bash
set -euo pipefail

staging_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
repo_root=$(git -C "$staging_dir" rev-parse --show-toplevel)
app_dir=${1:?Pass a new directory for the staging build}

# Vite and cf both resolve cloudflare.config.ts from the app root.
mkdir -p -- "$app_dir"
git -C "$repo_root" archive HEAD:apps/tampiloka | tar -x -C "$app_dir"
cp -- "$staging_dir"/{auth-redirect.ts,cloudflare.config.ts,vite.config.mts,worker.ts} "$app_dir/"
ln -sfn -- "$repo_root/apps/tampiloka/node_modules" "$app_dir/node_modules"
