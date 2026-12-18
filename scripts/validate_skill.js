#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
