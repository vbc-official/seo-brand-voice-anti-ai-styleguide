#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="321"
SKILL_SLUG="seo-brand-voice-anti-ai-styleguide"
REPO_URL="https://github.com/vbc-official/seo-brand-voice-anti-ai-styleguide.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Brand Positioning & Audience" "Who you serve, how your best practitioners speak, and what your brand stands against."
  printf '  - %s: %s\n' "Reference Samples" "2-3 existing pieces of copy (or competitor/admired examples) that feel 'right' vs. 'off-brand'."
  printf '  - %s: %s\n' "Channel Scope" "Where the guide applies (website, blog, email, social, product microcopy, support)."
  printf '  - %s: %s\n' "Formatting & Mechanics" "US vs. UK spelling, Oxford comma, title case vs. sentence case, punctuation rules (standard ASCII hyphens, no em-dashes)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Actionable Brand Voice Styleguide with 3-4 'X, not Y' pillars and channel tone matrix."
  printf '%s\n' "2. [ ] Categorized Anti-AI & Corporate-Jargon Blacklist with plain-English alternatives."
  printf '%s\n' "3. [ ] 3-5 annotated Before/After rewrite examples."
  printf '%s\n' "4. [ ] Mechanics checklist and copy-pasteable AI writer guardrail prompt."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
