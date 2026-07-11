---
name: create-docs
description: Generates or refreshes source-feature documentation under docs/features, including docs-index.md. Use when the user asks to create docs, document features, map source flows, generate feature docs, or update docs/features from the codebase.
argument-hint: ["[source path]"]
---

# Create Docs

Generate agent-oriented feature docs for the source base and keep `docs/features/docs-index.md` as the discovery map.

## Workflow

### 1. Pre-flight

Resolve the project root from `$ARGUMENTS` when provided; otherwise use the current workspace.

Read existing documentation before planning:

- `docs/features/docs-index.md` if it exists.
- `docs/features/README.md` if it exists.
- Existing `docs/features/*.md` feature docs.
- `CONTEXT.md`, `docs/adr/`, and `AGENTS.md` when present.

Use the current `docs/features` structure and naming style as the canonical pattern. If no feature docs exist, create:

- `docs/features/docs-index.md`
- Numbered feature docs such as `00-project-overview.md`, `01-routing-layout.md`, and so on.

### 2. Check setup skill

Check whether `setup-matt-pocock-skills` exists in any local skill location:

- `.cursor/skills/setup-matt-pocock-skills/SKILL.md`
- `~/.cursor/skills/setup-matt-pocock-skills/SKILL.md`
- `~/.agents/skills/setup-matt-pocock-skills/SKILL.md`

If the skill is missing, ask the user whether they want to install Matt Pocock's skills from https://github.com/mattpocock/skills. Do not proceed with durable documentation setup until the user answers.

If the skill exists but this repo lacks the expected setup output (`AGENTS.md` skill block or `docs/agents/`), tell the user what is missing and ask whether to run or complete `/setup-matt-pocock-skills` first.

### 3. Check source and knowledge graph

Identify the source base from `$ARGUMENTS` or the repo's usual source directories. For this project, prefer:

- `src/`
- `src/app/` (pages, layouts)
- `src/components/`
- `src/features/`
- `src/services/`

If the source base is empty or absent, bypass `/understand` and document only the project skeleton that exists.

If source exists, check whether the `understand` skill exists locally:

- `.cursor/skills/understand/SKILL.md`
- `~/.cursor/skills/understand/SKILL.md`
- `~/.agents/skills/understand/SKILL.md`

If `understand` is missing, ask the user whether to install it before generating docs. If it exists, check for `.understand-anything/knowledge-graph.json` and `.understand-anything/meta.json`.

Run `/understand` when:

- No knowledge graph exists.
- The graph is stale for the current source changes.
- The user explicitly asks for a fresh source analysis.

If `/understand` cannot run, continue with normal code search only after telling the user the docs will be source-search based rather than graph-assisted.

### 4. Discover features

Use the knowledge graph first when available, then verify against source files. Group code into features by user-facing behavior, not by arbitrary folder names.

For each feature, capture:

- Purpose and user-facing behavior.
- Key source files and routes.
- Entry points (URL, trigger, or user action).
- Public API, exports, hooks, or component contracts.
- Data ownership and API dependencies.
- Common usage patterns.
- Edge cases, loading/error states, and gotchas.

Prefer existing repo terms from `CONTEXT.md`, ADRs, and source names. Do not invent new terminology when a local name already exists.

### 5. Write feature docs

Create or update one Markdown file per feature under `docs/features/`.

Use this structure unless existing docs use a clearer local template:

```markdown
# Feature Name

## Purpose

Short description of what this feature does for the user.

## Key Files

- `src/app/.../page.tsx` — route/page component.
- `src/features/.../hook.ts` — data fetching and state.

## Flow

1. Entry point (URL or user action).
2. Loading/rendering steps.
3. Interaction and side effects.

## Public API

Document exports, hooks, props, route params, and query keys agents are likely to reuse.

## Usage Notes

Document constraints, naming rules, common mistakes, and test/debug entry points.
```

Keep docs concise and source-linked. Do not paste large code blocks unless the snippet is essential to explain an API contract.

When updating existing docs:

- Preserve useful manual explanations.
- Replace stale paths, names, and behavior.
- Keep numbering stable where possible.
- Add a new numbered file only when a feature is genuinely new.

### 6. Update docs-index.md

Always create or refresh `docs/features/docs-index.md`.

The index must include:

- A short description of the documented source base.
- A "Read order for new agents" list linking every feature doc.
- A "Source map" table mapping areas to key paths.
- A "Conventions agents should follow" section with high-signal rules for future code changes.

Use relative Markdown links. Verify every linked file exists.

### 7. Verify

Before finishing:

- Re-read `docs/features/docs-index.md`.
- Check that every feature doc linked from the index exists.
- Check that important features discovered from the source base are represented.
- Check Markdown formatting for broken headings, empty sections, and stale file paths.
- Summarize whether `/setup-matt-pocock-skills` and `/understand` were present, run, skipped, or blocked.

Do not run application test suites unless code changed. For docs-only changes, verification is doc consistency and link/path checks.
