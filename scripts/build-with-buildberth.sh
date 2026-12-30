#!/bin/sh
# Build dist/ in a shared BuildBerth slot and copy it back to this checkout.
# Builds natively here when the slot could not reproduce the checkout.
set -eu

root=$(cd "$(dirname "$0")/.." && pwd -P)

# Everything `npm ci` depends on. A change to any of it reinstalls.
install_key() {
  {
    node -p '[process.version, process.versions.modules, process.platform, process.arch].join(" ")'
    npm --version
    npm config list --json
    printf 'NODE_ENV=%s\n' "${NODE_ENV-}"
    for file in package.json package-lock.json .npmrc; do
      if [ -f "$file" ]; then
        printf '== %s\n' "$file"
        cat "$file"
      fi
    done
  } | git hash-object --stdin
}

if [ "${1-}" = --in-slot ]; then
  destination=$2
  stamp=node_modules/.buildberth-install
  key=$(install_key)
  if [ -f "$stamp" ] && [ "$(cat "$stamp")" = "$key" ]; then
    echo "build-with-buildberth: reusing node_modules"
  else
    npm ci --include=dev --prefer-offline
    printf '%s\n' "$key" >"$stamp"
  fi
  # Type-check from scratch, as a fresh checkout would.
  rm -rf node_modules/.tmp
  npm run build

  # Replace the caller's output while the slot is still leased.
  staging=$(mktemp -d "$destination.XXXXXX")
  trap 'rm -rf "$staging"' EXIT
  trap 'exit 1' HUP INT TERM
  cp -R dist "$staging/dist"
  rm -rf "$destination"
  mv "$staging/dist" "$destination"
  echo "build-with-buildberth: exported $destination"
  exit 0
fi

native() {
  echo "build-with-buildberth: $1; building natively in this checkout" >&2
  cd "$root"
  [ -d node_modules ] || npm ci --include=dev
  exec npm run build
}

command -v buildberth >/dev/null 2>&1 || native "buildberth is not on PATH"
changes=$(git -C "$root" status --porcelain --untracked-files=normal 2>/dev/null) ||
  native "this is not a Git checkout"
# Ignored settings never reach the slot.
settings=$(git -C "$root" ls-files --others -- ':(top,glob).env*' ':(top).npmrc')
[ -z "$settings" ] || native "the slot would not see $(printf '%s' "$settings" | tr '\n' ' ')"

cd "$root"
case $(buildberth run --help 2>&1 || true) in
  *-worktree*)
    # --worktree builds the files on disk, including uncommitted edits. It takes
    # new files only by name: pass those under src/ and public/, and leave any
    # other new file to the native build.
    other=$(git ls-files --others --exclude-standard -- . ':(exclude)src' ':(exclude)public' ':(exclude)dist.*')
    [ -z "$other" ] || native "new files outside src/ and public/ need a native build ($(printf '%s' "$other" | tr '\n' ' '))"
    new_files=$(git ls-files -z --others --exclude-standard -- src public | tr '\0' '\n')
    set -f
    IFS='
'
    set -- --worktree
    for file in $new_files; do
      set -- "$@" --include "$file"
    done
    set +f
    unset IFS
    ;;
  *)
    [ -z "$changes" ] || native "this buildberth cannot build uncommitted changes"
    set --
    ;;
esac

exec buildberth run --project squirrel-homepage --profile npm-vite \
  "$@" --keep node_modules --slots 2 --wait 300 -- \
  sh scripts/build-with-buildberth.sh --in-slot "$root/dist"
