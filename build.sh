#!/usr/bin/env bash
set -euo pipefail
rm -rf dist
mkdir -p dist
cp index.html robots.txt sitemap.xml dist/
cp -R assets about contact privacy terms disclaimer editorial-policy responsible-use dist/
