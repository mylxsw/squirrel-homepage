#!/bin/sh
# Build dist/ in a shared BuildBerth slot and copy it back to this checkout.
# Builds natively here when the slot could not reproduce the checkout.
set -eu

root=$(cd "$(dirname "$0")/.." && pwd -P)
# The only directory this script replaces.
output=$root/dist

fail() {
  echo "build-with-buildberth: $1" >&2
  exit "${2-1}"
}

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

# npm rewrites this file on every install, including ones made by hand.
installed_tree() {
  git hash-object node_modules/.package-lock.json 2>/dev/null || echo none
}

# Reinstall unless node_modules is still what this script installed from the
# current inputs. Runs in the directory that holds package.json.
install_dependencies() {
  # Before the stamp: a link carries a matching one along with it.
  [ ! -L node_modules ] || fail "node_modules is a link; refusing to use or reinstall through it"
  stamp=node_modules/.buildberth-install
  key=$(install_key)
  if [ -f "$stamp" ] && [ "$(cat "$stamp")" = "$key $(installed_tree)" ]; then
    echo "build-with-buildberth: reusing node_modules"
    return
  fi
  rm -f "$stamp"
  npm ci --include=dev --prefer-offline
  printf '%s %s\n' "$key" "$(installed_tree)" >"$stamp"
}

if [ "${1-}" = --in-slot ]; then
  # Internal. It only fills the empty staging directory the caller made; it
  # never removes or replaces anything outside this tree.
  [ "$#" -eq 2 ] || fail "--in-slot takes one staging directory" 2
  staging=$2
  case $staging in
    /*/dist.buildberth.??????) ;;
    *) fail "not a staging directory: $staging" 2 ;;
  esac
  [ -d "$staging" ] && [ ! -L "$staging" ] && [ -z "$(ls -A "$staging")" ] ||
    fail "not an empty staging directory: $staging" 2
  cd "$root"
  install_dependencies
  # Type-check from scratch, as a fresh checkout would.
  rm -rf node_modules/.tmp
  npm run build
  cp -R dist "$staging/dist"
  exit 0
fi
[ "$#" -eq 0 ] || fail "this script takes no arguments" 2

[ ! -L "$output" ] && { [ ! -e "$output" ] || [ -d "$output" ]; } ||
  fail "$output is a link or not a directory; refusing to replace it"

native() {
  echo "build-with-buildberth: $1; building natively in this checkout" >&2
  cd "$root"
  install_dependencies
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

staging=$(mktemp -d "$output.buildberth.XXXXXX")
trap 'rm -rf "$staging"' EXIT
trap 'exit 1' HUP INT TERM
buildberth run --project squirrel-homepage --profile npm-vite \
  "$@" --keep node_modules --slots 2 --wait 300 -- \
  sh scripts/build-with-buildberth.sh --in-slot "$staging"

# rename(2) never moves a directory into another one, so builds publishing at
# the same time cannot nest their outputs. The replaced output waits in staging.
node - "$staging/dist" "$output" "$staging/previous" <<'JS'
const fs = require("fs");
const [built, output, previous] = process.argv.slice(-3);
for (let attempt = 0; ; attempt++) {
  const found = fs.lstatSync(output, { throwIfNoEntry: false });
  if (found && !found.isDirectory()) throw new Error(`${output} is not a plain directory`);
  try {
    fs.renameSync(built, output);
    break;
  } catch (error) {
    if (!["ENOTEMPTY", "EEXIST"].includes(error.code) || attempt === 100) throw error;
  }
  try {
    fs.renameSync(output, previous + attempt);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}
JS
echo "build-with-buildberth: exported $output"
