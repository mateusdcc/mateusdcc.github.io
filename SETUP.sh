#!/usr/bin/env bash
set -euo pipefail

OWNER="${OWNER:-mateusdcc}"
REPO_NAME="${1:-${REPO_NAME:-portfolio-vim}}"
VISIBILITY=${VISIBILITY:-private}
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET="$OWNER/$REPO_NAME"

require_tool() {
  command -v "$1" >/dev/null 2>&1 || {
    echo "Missing required tool: $1" >&2
    exit 1
  }
}

check_tools() {
  for tool in git node npm tsc gh; do
    require_tool "$tool"
  done
}

check_visibility() {
  case "$VISIBILITY" in
    private|public|internal) return ;;
    *) echo "Invalid VISIBILITY: $VISIBILITY" >&2; exit 1 ;;
  esac
}

check_auth() {
  gh auth status >/dev/null 2>&1 || {
    echo "Authenticate first with: gh auth login" >&2
    exit 1
  }
}

ensure_repository() {
  if [ -d .git ]; then return; fi
  git init -b main
  git add .
  git commit -m "feat: publish vim portfolio"
}

ensure_identity() {
  git config user.name >/dev/null 2>&1 || git config user.name "Mateus Cavalcanti"
  git config user.email >/dev/null 2>&1 || git config user.email "mateusdc@proton.me"
}

run_verification() {
  npm test
  npm run check
  npm run build
  git diff --check
}

create_remote() {
  if gh repo view "$TARGET" >/dev/null 2>&1; then return; fi
  gh repo create "$TARGET" "--$VISIBILITY" --source=. --remote=origin
}

set_remote() {
  local url="https://github.com/$TARGET.git"
  if git remote get-url origin >/dev/null 2>&1; then
    git remote set-url origin "$url"
  else
    git remote add origin "$url"
  fi
}

push_history() {
  local branch
  branch="$(git branch --show-current)"
  git push -u origin "$branch:main"
  git push origin --all
  git push origin --tags
}

main() {
  cd "$ROOT"
  check_tools
  check_visibility
  check_auth
  ensure_repository
  ensure_identity
  run_verification
  create_remote
  set_remote
  push_history
  echo "Published private-ready portfolio to https://github.com/$TARGET"
}

main "$@"
