#!/usr/bin/env python3
"""Python runner and input validator for seo-brand-voice-anti-ai-styleguide."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "321",
  "slug": "seo-brand-voice-anti-ai-styleguide",
  "title": "Defining a Distinct Brand Voice That Removes Generic AI Phrasing",
  "description": "Builds an actionable brand voice styleguide with concrete do/don't rewrites, banned AI-cliche lists, and channel tone dials so all human and AI-assisted copy sounds unmistakably human.",
  "category": "SEO, Content & Copywriting",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Brand Positioning & Audience",
      "detail": "Who you serve, how your best practitioners speak, and what your brand stands against."
    },
    {
      "field": "Reference Samples",
      "detail": "2-3 existing pieces of copy (or competitor/admired examples) that feel 'right' vs. 'off-brand'."
    },
    {
      "field": "Channel Scope",
      "detail": "Where the guide applies (website, blog, email, social, product microcopy, support)."
    },
    {
      "field": "Formatting & Mechanics",
      "detail": "US vs. UK spelling, Oxford comma, title case vs. sentence case, punctuation rules (standard ASCII hyphens, no em-dashes)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define 3-4 Voice Pillars with Operational Boundaries",
      "actions": [
        "Establish each pillar as '[Trait], NOT [Anti-Trait]' (for example, 'Direct, NOT blunt'; 'Technical, NOT academic').",
        "Write 2 concrete copy examples illustrating each boundary."
      ]
    },
    {
      "stepTitle": "Build the Banned Phrases & Anti-AI Blacklist",
      "actions": [
        "Compile a categorized blacklist of banned AI clichés, empty filler openers, and corporate buzzwords.",
        "Provide plain-English replacements for each banned pattern."
      ]
    },
    {
      "stepTitle": "Create Channel Tone Dials",
      "actions": [
        "Map how formality, humor, and technical depth shift across Landing Pages, Blog/Docs, Lifecycle Email, and Support/Error states.",
        "Include sample microcopy for high-stakes moments (pricing, errors, cancellation)."
      ]
    },
    {
      "stepTitle": "Author Before-and-After Rewrite Benchmarks",
      "actions": [
        "Take 3-5 generic/AI-sounding paragraphs from real drafts and rewrite them in the target brand voice.",
        "Annotate the exact edits made (cut throat-clearing, replaced abstract noun with verb, added specific example)."
      ]
    },
    {
      "stepTitle": "Codify Mechanics and Prompt Guardrails",
      "actions": [
        "Document grammar/style mechanics (sentence case headings, active voice, standard ASCII hyphens, number formatting).",
        "Package a compact 15-line system-prompt snippet writers can paste into AI tools."
      ]
    }
  ],
  "rules": [
    "Pillar Rule: Every voice attribute must have a 'We are X, not Y' guardrail and a real sentence pair.",
    "Cadence Rule: Never write 4 consecutive sentences of identical length or identical 'Not only X, but also Y' structure.",
    "Opening Rule: Delete the first 1-2 warm-up sentences of any draft if they merely restate that a topic is important."
  ],
  "pitfalls": [
    "Writing a 20-page brand manifesto full of abstract moodboards that no writer reads before drafting.",
    "Using banned words in the styleguide's own examples.",
    "Confusing 'casual' with 'sloppy' or 'unprofessional' in high-trust B2B contexts."
  ],
  "checklist": [
    "Actionable Brand Voice Styleguide with 3-4 'X, not Y' pillars and channel tone matrix.",
    "Categorized Anti-AI & Corporate-Jargon Blacklist with plain-English alternatives.",
    "3-5 annotated Before/After rewrite examples.",
    "Mechanics checklist and copy-pasteable AI writer guardrail prompt."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
