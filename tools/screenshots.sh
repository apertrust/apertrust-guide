#!/bin/sh
# Renders the screenshots the app draws for the Guide's pages, most being taken by hand,
# through the screenshot run in Apertrust's tests (its issue #1267), and puts each beside its page:
# a shot named `toolbar` is `src/content/docs/en/toolbar.png`, one named
# `tools/processing/exposure` is `src/content/docs/en/tools/processing/exposure.png`.
# The shots show the sample photos, the release the app pins, downloaded once into
# .samples/ and checked against its SHA-256.
#
# Usage: tools/screenshots.sh APP        (APP an Apertrust checkout, on a computer with a
#                                         GPU to render on; unzip and curl needed)
set -eu

[ $# -eq 1 ] || { echo "usage: tools/screenshots.sh APP, an Apertrust checkout" >&2; exit 2; }
app=$(cd -- "$1" >/dev/null && pwd)
root=$(cd -- "$(dirname -- "$0")/.." >/dev/null && pwd)

# The sample photos' release the app pins, read from its checkout, so the shots show the
# set that version of the app gets.
pins="$app/crates/library/src/samples.rs"
number=$(sed -n 's/^const PINNED: u32 = \([0-9]*\);$/\1/p' "$pins")
sha256=$(sed -n 's/^const PINNED_SHA256: &str = "\([0-9a-f]*\)";$/\1/p' "$pins")
if [ -z "$number" ] || [ -z "$sha256" ]; then
  echo "$pins names no pinned release of the sample photos" >&2
  exit 1
fi
name="Apertrust-Sample-Photos-$number.zip"
url="https://github.com/apertrust/apertrust-sample-photos/releases/download/photos-$number/$name"

# Downloaded and checked once into .samples/, unpacked beside its place and moved there
# last, so an interrupted run leaves nothing that looks whole.
samples="$root/.samples"
photos="$samples/$number/Apertrust Sample Photos"
if [ ! -d "$photos" ]; then
  mkdir -p "$samples"
  curl -fL --proto =https --retry 3 -o "$samples/$name" "$url"
  if command -v sha256sum >/dev/null; then got=$(sha256sum "$samples/$name"); else got=$(shasum -a 256 "$samples/$name"); fi
  if [ "${got%% *}" != "$sha256" ]; then
    rm -f "$samples/$name"
    echo "the sample photos' zip is not the release the app pins" >&2
    exit 1
  fi
  unpacking="$samples/$number.unpacking"
  rm -rf "$unpacking"
  mkdir -p "$unpacking" "$samples/$number"
  unzip -q "$samples/$name" -d "$unpacking"
  mv "$unpacking/Apertrust Sample Photos" "$photos"
  rm -rf "$unpacking" "$samples/$name"
fi

shots=$(mktemp -d)
trap 'rm -rf "$shots"' EXIT
(cd "$app" && APERTRUST_GUIDE_SHOTS="$shots" APERTRUST_SAMPLE_PHOTOS="$photos" \
  cargo test --release -p apertrust guide_screenshots -- --ignored)
made=$(cd "$shots" && find . -name '*.png')
if [ -z "$made" ]; then
  echo "$app rendered no screenshots: its tests have no guide_screenshots run" >&2
  exit 1
fi
echo "$made" | while read -r shot; do
  mkdir -p "$root/src/content/docs/en/$(dirname "$shot")"
  cp "$shots/$shot" "$root/src/content/docs/en/$shot"
  echo "${shot#./}"
done
