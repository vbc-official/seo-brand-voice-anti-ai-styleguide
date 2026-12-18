# Defining a Distinct Brand Voice That Removes Generic AI Phrasing (Xây dựng cẩm nang giọng điệu thương hiệu loại bỏ văn phong AI sáo rỗng)

> **Category / Danh mục:** SEO, Content & Copywriting | **Repository:** `vbc-official/seo-brand-voice-anti-ai-styleguide` | **License:** MIT

- **EN:** Builds an actionable brand voice styleguide with concrete do/don't rewrites, banned AI-cliche lists, and channel tone dials so all human and AI-assisted copy sounds unmistakably human.
- **VI:** **Xây dựng cẩm nang giọng điệu thương hiệu loại bỏ văn phong AI sáo rỗng** - Thiết lập bộ quy chuẩn giọng điệu thương hiệu thực tiễn kèm ví dụ viết lại nên/không nên và danh sách từ ngữ AI bị cấm để mọi nội dung đều mang dấu ấn con người rõ nét.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Defining a Distinct Brand Voice That Removes Generic AI Phrasing** (**Xây dựng cẩm nang giọng điệu thương hiệu loại bỏ văn phong AI sáo rỗng**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Creating a brand voice and editorial styleguide for a growing marketing or product team.
- Fixing blog posts, emails, and landing pages that sound robotic, repetitive, or unmistakably LLM-generated.
- Onboarding freelance writers or configuring AI writing workflows with strict lexical guardrails.
- Auditing existing site copy for tone consistency across docs, marketing, and product UI.

**Sample Prompts (EN / VI):**
- *"Use `seo-brand-voice-anti-ai-styleguide` to execute Defining a Distinct Brand Voice That Removes Generic AI Phrasing for my current project."*
- *"Áp dụng skill `seo-brand-voice-anti-ai-styleguide` (Xây dựng cẩm nang giọng điệu thương hiệu loại bỏ văn phong AI sáo rỗng) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Defining a Distinct Brand Voice That Removes Generic AI Phrasing."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- A useful styleguide shows concrete Before/After rewrites, not just 4 vague adjectives like 'Bold, Friendly, Smart, Authentic'.
- Eliminate high-frequency LLM tells ('delve', 'tapestry', 'in today's fast-paced world', 'unlock the power of', 'seamless', 'testament').
- Vary sentence length intentionally: mix crisp 5-word statements with detailed 20-word explanations to create human cadence.
- Voice stays constant across the brand; Tone adapts to context (celebratory in onboarding vs. calm and direct in incident comms).

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Brand Positioning & Audience** | Who you serve, how your best practitioners speak, and what your brand stands against. |
| **Reference Samples** | 2-3 existing pieces of copy (or competitor/admired examples) that feel 'right' vs. 'off-brand'. |
| **Channel Scope** | Where the guide applies (website, blog, email, social, product microcopy, support). |
| **Formatting & Mechanics** | US vs. UK spelling, Oxford comma, title case vs. sentence case, punctuation rules (standard ASCII hyphens, no em-dashes). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Brand Positioning & Audience": "<Who you serve, how your best practitioners speak>",
  "Reference Samples": "<2-3 existing pieces of copy (or competitor/admir>",
  "Channel Scope": "<Where the guide applies (website, blog, email, s>",
  "Formatting & Mechanics": "<US vs. UK spelling, Oxford comma, title case vs.>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Define 3-4 Voice Pillars with Operational Boundaries
  - Establish each pillar as '[Trait], NOT [Anti-Trait]' (for example, 'Direct, NOT blunt'; 'Technical, NOT academic').
  - Write 2 concrete copy examples illustrating each boundary.

### Step 2: Build the Banned Phrases & Anti-AI Blacklist
  - Compile a categorized blacklist of banned AI clichés, empty filler openers, and corporate buzzwords.
  - Provide plain-English replacements for each banned pattern.

### Step 3: Create Channel Tone Dials
  - Map how formality, humor, and technical depth shift across Landing Pages, Blog/Docs, Lifecycle Email, and Support/Error states.
  - Include sample microcopy for high-stakes moments (pricing, errors, cancellation).

### Step 4: Author Before-and-After Rewrite Benchmarks
  - Take 3-5 generic/AI-sounding paragraphs from real drafts and rewrite them in the target brand voice.
  - Annotate the exact edits made (cut throat-clearing, replaced abstract noun with verb, added specific example).

### Step 5: Codify Mechanics and Prompt Guardrails
  - Document grammar/style mechanics (sentence case headings, active voice, standard ASCII hyphens, number formatting).
  - Package a compact 15-line system-prompt snippet writers can paste into AI tools.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Pillar Rule: Every voice attribute must have a 'We are X, not Y' guardrail and a real sentence pair.
- Cadence Rule: Never write 4 consecutive sentences of identical length or identical 'Not only X, but also Y' structure.
- Opening Rule: Delete the first 1-2 warm-up sentences of any draft if they merely restate that a topic is important.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Writing a 20-page brand manifesto full of abstract moodboards that no writer reads before drafting.
- [!] Using banned words in the styleguide's own examples.
- [!] Confusing 'casual' with 'sloppy' or 'unprofessional' in high-trust B2B contexts.

### Verification Checklist
- [ ] Actionable Brand Voice Styleguide with 3-4 'X, not Y' pillars and channel tone matrix.
- [ ] Categorized Anti-AI & Corporate-Jargon Blacklist with plain-English alternatives.
- [ ] 3-5 annotated Before/After rewrite examples.
- [ ] Mechanics checklist and copy-pasteable AI writer guardrail prompt.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/seo-brand-voice-anti-ai-styleguide.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\seo-brand-voice-anti-ai-styleguide` (Windows) or `~/.gemini/config/plugins/seo-brand-voice-anti-ai-styleguide` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/seo-brand-voice-anti-ai-styleguide/` into `.agents/skills/seo-brand-voice-anti-ai-styleguide` or `.claude/skills/seo-brand-voice-anti-ai-styleguide`.

### Repository Layout / Cấu trúc tệp
```text
seo-brand-voice-anti-ai-styleguide/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/seo-brand-voice-anti-ai-styleguide/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
