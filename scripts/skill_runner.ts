import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
