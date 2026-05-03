# Story 1.1: Initialize the Public App Foundation

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a developer,
I want the approved frontend starter and content pipeline foundation initialized,
so that the public site can be built on a stable static-first architecture.

## Acceptance Criteria

1. The project is initialized with the approved Vite React TypeScript starter and Tailwind Vite integration, using a Node version compatible with current Vite requirements.
2. The baseline codebase structure separates authored content, generated artifacts, and runtime UI code according to the architecture.
3. The app foundation includes a typed content access boundary for generated data, and page components do not parse raw Markdown directly.
4. The baseline site configuration and app shell support Macedonian as the default public language and preserve mobile-first and accessibility-first defaults.

## Tasks / Subtasks

- [x] Initialize the approved frontend starter and baseline tooling (AC: 1)
  - [x] Scaffold the app with `npm create vite@latest krklino -- --template react-ts` in the project root implementation area agreed for the app.
  - [x] Install and wire Tailwind using the official `tailwindcss` and `@tailwindcss/vite` integration.
  - [x] Confirm package scripts at minimum support `dev`, `build`, and `preview`.
  - [x] Ensure the resulting setup targets Node.js `20.19+` or `22.12+` compatibility.

- [x] Establish the architectural folder boundaries in the codebase (AC: 2)
  - [x] Create the initial `src/app`, `src/content`, `src/features`, and `src/shared` structure.
  - [x] Create the authored-content and generated-artifact roots defined by architecture: `content/` and `generated/`.
  - [x] Add placeholder README or keep-empty strategy only where needed to preserve required directories without inventing runtime behavior.
  - [x] Do not implement feature pages, topic views, search flows, or contributor workflow logic in this story.

- [x] Add the typed content access boundary (AC: 3)
  - [x] Define initial content-facing TypeScript types for generated runtime data.
  - [x] Create placeholder query/loader modules under `src/content/queries/` for future generated artifact access.
  - [x] Create placeholder schema/adapter modules under `src/content/schemas/` and `src/content/adapters/` only as needed to establish the boundary.
  - [x] Ensure no page or app-shell component directly reads or parses Markdown files.

- [x] Configure the baseline app shell for Macedonian, responsiveness, and accessibility (AC: 4)
  - [x] Create the initial app shell entrypoints (`src/main.tsx`, `src/app/App.tsx`, `src/app/router.tsx`) in a minimal but valid form.
  - [x] Add baseline global styles and token files under `src/app/styles/`.
  - [x] Create a site configuration module under `src/shared/config/` with Macedonian-first defaults.
  - [x] Preserve semantic structure, visible focus readiness, and mobile-first layout assumptions in the starter shell.

- [x] Add baseline verification for the foundation slice (AC: 1, 2, 3, 4)
  - [x] Ensure the starter app builds successfully.
  - [x] Ensure the directory structure and typed-content boundary compile cleanly.
  - [x] Verify the app shell can render without depending on future stories.

## Dev Notes

- This story is the foundation story for Epic 1 and should activate Epic 1 without implementing the homepage experience itself.
- Keep the implementation minimal but structurally correct. This story establishes the stack, folders, shell, and boundaries that later stories build on.
- Do not collapse the architecture into a framework not selected by the project. The approved baseline is Vite + React + TypeScript, not Next.js.
- Do not introduce a database, server runtime, CMS admin layer, or in-app authentication.
- Do not add direct Markdown parsing to UI components. Raw Markdown stays in `content/`; runtime UI should eventually consume generated artifacts through typed loaders.
- Do not prematurely implement search, topic pages, article detail pages, or contributor PR workflow in this story.

### Technical Requirements

- Starter stack:
  - React `19.2`
  - Vite starter with `react-ts`
  - TypeScript `6.x` baseline from architecture
  - Tailwind CSS `4.2` with `@tailwindcss/vite`
- Node requirement from current Vite docs: `20.19+` or `22.12+`.
- Runtime model: browser-first static application.
- Deployment model remains static build output, so foundation code must stay compatible with `vite build` output to `dist`.

### Architecture Compliance

- Preserve the repository-native model:
  - `content/` is for human-authored source files.
  - `generated/` is for machine-derived runtime artifacts.
  - `src/` is for application code only.
- Maintain the approved architecture boundary:
  - `src/app` owns shell, routing, and top-level providers.
  - `src/content` owns schemas, adapters, and query/load boundaries.
  - `src/features` will own domain behavior later.
  - `src/shared` owns reusable primitives, config, utilities, and types.
- Macedonian is the default source and presentation language. The initial site configuration should reflect that even if full content is not yet rendered.

### Library / Framework Requirements

- Use the official Vite scaffolding flow.
- Use the official Tailwind Vite plugin flow:
  - install `tailwindcss` and `@tailwindcss/vite`
  - register the plugin in `vite.config.ts`
  - import Tailwind in the main CSS entry file.
- Stay with React Router as the planned navigation layer, but only add the minimal router foundation required for the shell in this story.
- Avoid introducing extra state libraries, CMS tooling, markdown-runtime libraries, or server frameworks here.

### File Structure Requirements

- Expected minimum structure established by this story:
  - `content/`
  - `generated/`
  - `src/app/`
  - `src/content/queries/`
  - `src/content/schemas/`
  - `src/content/adapters/`
  - `src/features/`
  - `src/shared/config/`
  - `src/shared/types/`
  - `src/shared/lib/`
  - `src/app/styles/`
- Keep naming consistent with architecture:
  - components in PascalCase
  - functions and variables in camelCase
  - content and artifact file names in kebab-case where applicable.

### Testing Requirements

- At minimum, validate the foundation slice with executable checks appropriate to a fresh frontend scaffold.
- Preferred first checks:
  - install succeeds
  - build succeeds
  - any baseline type/lint checks configured by the starter succeed
- Do not invent broad test suites in this story. Add only the minimum validation needed to prove the starter foundation is sound.

### Project Structure Notes

- The current repository already contains planning artifacts, but not the app scaffold described by architecture.
- This story should create the implementation foundation in a way that matches the planned structure rather than the default Vite folder layout alone.
- If the starter creates files that conflict with the target structure, normalize them immediately in this story rather than leaving drift for later stories.

### References

- Epic and story definition: [Source: _bmad-output/planning-artifacts/epics.md, Epic 1 / Story 1.1]
- Product constraints and success criteria: [Source: _bmad-output/planning-artifacts/prd.md, Executive Summary; Success Criteria; MVP Scope]
- Starter decision and baseline stack: [Source: _bmad-output/planning-artifacts/architecture.md, Starter Template Evaluation; Core Architectural Decisions]
- Content/runtime boundaries and project structure: [Source: _bmad-output/planning-artifacts/architecture.md, Data Architecture; Frontend Architecture; Project Structure & Boundaries; Implementation Patterns & Consistency Rules]
- UX requirements for mobile-first, accessibility, and progress-dashboard direction: [Source: _bmad-output/planning-artifacts/ux-design-specification.md, Design Direction Decision; UX Consistency Patterns; Responsive Design & Accessibility]
- Latest official stack guidance:
  - [Source: vite.dev/guide, Scaffolding Your First Vite Project; Node compatibility note]
  - [Source: react.dev/versions, Latest version]
  - [Source: tailwindcss.com/docs/installation/using-vite, Using Vite]

### Review Findings

- [x] [Review][Patch] Generated content loaders mask missing or broken artifacts by always returning empty arrays [/Users/ilchebedelovski/Development/projects/github.com/ilchebedelovski/krklino/src/content/queries/loadArticles.ts:5]
- [x] [Review][Patch] Runtime schema guards only check field presence, so invalid generated data can pass the typed content boundary [/Users/ilchebedelovski/Development/projects/github.com/ilchebedelovski/krklino/src/content/schemas/articleSchema.ts:12]
- [x] [Review][Patch] Primary navigation uses non-router markup and exposes visible placeholder items that are hidden from assistive technology [/Users/ilchebedelovski/Development/projects/github.com/ilchebedelovski/krklino/src/app/layouts/RootLayout.tsx:16]
- [x] [Review][Patch] Error boundary fallback contains mixed-script copy that breaks the Macedonian-first shell text [/Users/ilchebedelovski/Development/projects/github.com/ilchebedelovski/krklino/src/app/providers/ErrorBoundaryProvider.tsx:28]

## Dev Agent Record

### Agent Model Used

GPT-5.4

### Debug Log References

- `npm run build`
- `npm run lint`

### Completion Notes List

- Ultimate context engine analysis completed - comprehensive developer guide created.
- First backlog story selected automatically from sprint status.
- No previous story file exists, so there are no prior implementation learnings to inherit yet.
- Recent git history only contains planning-artifact milestones; no existing implementation patterns were detected in app code.
- Repaired an initially misplaced Vite scaffold, normalized it into the repository root, and renamed the package to `krklino`.
- Replaced the default Vite demo with a Macedonian-first app shell, minimal router foundation, and accessible layout primitives.
- Added the initial content boundary modules under `src/content/` so future stories consume generated artifacts through typed loaders instead of Markdown parsing in UI components.
- Added `content/` and `generated/` roots with placeholder documentation to preserve the architecture boundary from the first implementation story.
- Validation passed with `npm run build` and `npm run lint`.

### File List

- _bmad-output/implementation-artifacts/1-1-initialize-the-public-app-foundation.md
- content/README.md
- generated/README.md
- package.json
- src/app/App.tsx
- src/app/layouts/RootLayout.tsx
- src/app/providers/ErrorBoundaryProvider.tsx
- src/app/router.tsx
- src/app/routes/FoundationRoute.tsx
- src/app/styles/index.css
- src/app/styles/prose.css
- src/app/styles/tokens.css
- src/content/adapters/articleAdapter.ts
- src/content/adapters/topicAdapter.ts
- src/content/queries/loadArticles.ts
- src/content/queries/loadTopics.ts
- src/content/schemas/articleSchema.ts
- src/content/schemas/topicSchema.ts
- src/features/README.md
- src/main.tsx
- src/shared/config/siteConfig.ts
- src/shared/lib/assertNever.ts
- src/shared/types/content.ts
- src/vite-env.d.ts
- vite.config.ts