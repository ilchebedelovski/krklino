---
stepsCompleted:
  - 1
  - 2
  - 3
  - 4
  - 5
  - 6
  - 7
  - 8
inputDocuments:
  - /Users/ilchebedelovski/Development/projects/github.com/ilchebedelovski/krklino/_bmad-output/planning-artifacts/prd.md
  - /Users/ilchebedelovski/Development/projects/github.com/ilchebedelovski/krklino/_bmad-output/planning-artifacts/ux-design-specification.md
workflowType: 'architecture'
lastStep: 8
status: 'complete'
completedAt: '2026-05-02'
project_name: 'krklino'
user_name: 'Ilche'
date: '2026-05-01'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**

The PRD defines a public civic transparency platform centered on publishing structured public updates, browsing them by topic or category, searching them, and presenting visible progress through articles, tables, dashboards, pie charts, and similar lightweight reporting.

Architecturally, the functional requirements imply a system with at least these major capabilities:
- structured content ingestion through repository-managed files
- deterministic content validation and build behavior
- public rendering of article and topic pages
- search across civic updates and topics
- summary/reporting modules that derive readable progress views from content
- deployment-triggered publication after merge
- lightweight operational confirmation that published content succeeded

The contributor and reviewer flows remain external to the public application in the sense that GitHub handles authoring and review mechanics, but the architecture still needs to support their workflow through content models, validation rules, templates, and publish behavior.

The PRD also includes deferred post-MVP functionality for structured institutional requests and PDF generation. That work should be treated as future extensibility rather than current MVP architecture scope unless explicitly pulled forward.

**Non-Functional Requirements:**

The NFRs are highly architecture-shaping:

- fully file-based architecture inside the repository
- no database
- no in-app user or role management
- GitHub pull requests as the contribution and review mechanism
- static deployment with minimal hosting cost
- suitability for GCP bucket or equivalent static hosting
- Macedonian-language public interface
- maintainable, repeatable content structures for non-developer contributors
- strong accessibility expectations from the UX specification
- mobile-first responsive delivery
- calm, readable performance across public browsing flows

These constraints sharply narrow the architectural solution space. The architecture must maximize simplicity, determinism, and build-time generation while still supporting structured discovery, visual reporting, and search in a public-facing interface.

**Scale & Complexity:**

The project is not enterprise-scale, but it is not trivial. It is a medium-complexity greenfield web platform with relatively low infrastructure complexity and moderate content/domain complexity.

- Primary domain: static web publishing platform with structured civic content
- Complexity level: medium
- Estimated architectural components: 6 to 9 major components/subsystems

The main complexity does not come from distributed systems or backend scale. It comes from combining:
- static architecture constraints
- disciplined repository-based publishing
- structured topic and progress discovery
- search and reporting needs
- accessibility and responsive UX quality

### Technical Constraints & Dependencies

The known architectural constraints and dependencies are:

- the solution must remain file-based and repository-native
- contributors and reviewers depend on GitHub as the editorial workflow platform
- the public application must be deployable as static assets
- the content model must be simple enough for non-developers to use repeatedly
- the interface must be rendered in Macedonian
- search and reporting must work without introducing a traditional database-backed runtime architecture
- charts, summaries, and evidence modules must remain understandable and accessible
- images are occasional supporting evidence, not a primary content dependency
- any future formal-request/PDF workflow should be isolatable from MVP architecture

The likely dependency pattern is therefore:
repository content -> validation/build pipeline -> static site output -> static hosting/CDN delivery

### Cross-Cutting Concerns Identified

Several concerns will affect multiple architectural components:

- **Content modeling:** article schema, topic taxonomy, metadata structure, summary/reporting inputs
- **Validation:** ensuring contributor submissions are complete, correctly structured, and safe to publish
- **Search:** providing useful discovery without introducing a database-centric architecture
- **Build-time derivation:** generating topic indexes, summaries, and dashboard/reporting views from source content
- **Accessibility:** enforcing semantic structure, readable charts, keyboard support, contrast, and content clarity
- **Responsive rendering:** preserving hierarchy and usability across mobile, tablet, and desktop
- **Localization:** ensuring Macedonian public content and interface consistency
- **Operational visibility:** lightweight verification that approved content has been built and published correctly
- **Extensibility:** keeping the architecture open to future PDF/request workflows without contaminating MVP simplicity

## Starter Template Evaluation

### Primary Technology Domain

Web application based on project requirements analysis.

More specifically, this is a static-friendly React web platform for public content discovery, structured civic updates, and lightweight reporting rather than a server-heavy full-stack application.

### Starter Options Considered

**Option 1: Vite + React + TypeScript**
This is the leanest and most aligned option for the current project constraints.

Why it fits:
- official Vite support for `react-ts` templates
- optimized static production output in `dist`
- straightforward deployment to static hosting/CDN targets
- minimal architectural assumptions beyond React client application structure
- works cleanly with Tailwind's current Vite integration path
- preserves flexibility for file-based content, build-time generation, and static deployment workflows

Trade-offs:
- routing, content loading conventions, and app structure need to be defined by the architecture
- fewer batteries included than a framework starter
- more architectural decisions remain ours, which is good here as long as they are documented clearly

**Option 2: React Router v7 Framework Starter**
This is the stronger "React-endorsed framework" alternative.

Why it fits:
- current official `create-react-router` CLI
- maintained and production-oriented
- provides stronger routing conventions and framework structure up front
- can be paired with Vite and has ready-to-deploy templates

Trade-offs:
- introduces more framework opinion earlier than this project currently needs
- better suited if we want stronger route/data conventions from the beginning
- may be heavier than necessary for a static-first, file-based civic publishing platform

### Selected Starter: Vite + React + TypeScript

**Rationale for Selection:**

Vite + React + TypeScript is the best fit for krklino because it aligns most directly with the product's architectural constraints and your stated preferences.

The project is static-first, file-based, repository-native, and intended for low-cost deployment to static hosting on GCP or equivalent infrastructure. Vite is explicitly optimized to build static assets for production and deploy the generated `dist` folder to generic static hosting platforms.

This option also respects your selected stack exactly:
- TypeScript
- React
- Tailwind
- static hosting deployment target

It avoids introducing a heavier full-stack framework model before the architecture has established a need for one. Since the product does not currently require SSR, server actions, runtime database access, or in-app auth, the lighter starter produces a cleaner foundation.

### Initialization Command

```bash
npm create vite@latest krklino -- --template react-ts
```

**Immediate Tailwind Setup After Initialization:**

```bash
npm install tailwindcss @tailwindcss/vite
```

### Architectural Decisions Provided by Starter

**Language & Runtime:**
- TypeScript-enabled React application
- modern Node-based frontend toolchain
- browser-first client application model

**Styling Solution:**
- no styling framework forced by the starter
- Tailwind can be added cleanly using the official Vite plugin workflow

**Build Tooling:**
- Vite development server
- Vite production build output to `dist`
- local production preview via `vite preview`

**Testing Framework:**
- not imposed by the basic starter
- testing stack remains an explicit architecture decision later

**Code Organization:**
- minimal default React project structure
- enough scaffolding to start, but not enough imposed structure to fight the architecture
- route/content/module organization remains under our control

**Development Experience:**
- fast local dev server
- strong HMR workflow
- simple production build pipeline
- low-friction setup for a small team
- good fit for a static deployment model

**Note:** Project initialization using this command should be the first implementation story.

## Core Architectural Decisions

### Technology Baseline

The architecture baseline for MVP is:

- React 19.2 for the frontend application
- Vite as the build tool and static asset pipeline
- TypeScript 6.x as the typed application language baseline
- Tailwind CSS 4.2 using the official Vite plugin
- Node.js 20.19+ or 22.12+ to satisfy current Vite requirements
- static deployment to GCP storage/CDN infrastructure or equivalent

This baseline keeps the application aligned with the chosen stack while avoiding premature adoption of server-heavy or framework-heavy patterns that are not required by the current scope.

### Data Architecture

The repository will act as the system of record for MVP content.

That means:

- source content is stored in the Git repository
- public content remains file-based with no runtime database
- content is transformed at build time into normalized static JSON artifacts for the frontend
- dashboard/reporting inputs, topic indexes, and search indexes are generated during the build pipeline
- the deployed runtime consumes static assets only

This is the cleanest fit for a static-first civic publishing platform because it preserves deterministic builds, low hosting cost, and straightforward rollback/version control.

### Content Authoring Model

New public content will be authored in Markdown.

To make authoring manageable for non-technical contributors:

- each article begins from a predefined repository template
- templates include dummy placeholder text and required metadata/structure
- authors replace the placeholder text with the real article content instead of creating structure from scratch
- the initial template set must cover the standard article format and be extendable for future content types

Markdown is the preferred source format because it is simple enough for GitHub web editing, review-friendly in pull requests, and easy to transform into static site output.

### Language Policy

The source content and the public interface will both be Macedonian by default.

That means:

- article source files are written in Macedonian
- published article content is rendered in Macedonian
- shared UI labels, navigation, and public-facing copy are Macedonian
- validation rules should enforce required Macedonian content fields before merge when practical

This keeps the editorial workflow and the public product aligned rather than treating localization as a later translation layer.

### Contribution and Review Workflow

Every new article or content update will go through GitHub pull requests.

The architectural implications are:

- contributors work through GitHub without requiring local project setup
- predefined PR templates should capture the metadata and checklist reviewers need consistently
- content templates and validation rules should reduce formatting and structure mistakes before review
- admin reviewers use standard GitHub review and approval as the publication governance model
- merge triggers the validation/build/deploy workflow that publishes approved content

This keeps editorial control outside the application while still making the content model and build pipeline responsible for consistency.

### Authentication and Security

There is no in-app authentication or role system in MVP.

Instead:

- contributor access control lives in GitHub repository permissions
- the public application is read-only and contains no client-side secrets
- CI validation, review rules, and branch protections act as the quality and governance controls
- rendered content must be sanitized and constrained to safe supported markup patterns
- deployment should include strict static-site security headers such as CSP and related browser protections

This approach is appropriate because the workflow risk is editorial and operational, not identity-rich application behavior.

### API and Communication Patterns

MVP should not introduce a custom runtime backend API.

Instead:

- the frontend consumes versioned static JSON artifacts from same-origin assets
- build-time adapters transform repository content into UI-ready data shapes
- the frontend should use a typed content access layer so page components do not parse raw source files directly
- search should use a generated client-consumable index rather than a server-side search service

This avoids backend complexity while still keeping a clean separation between source content, generated artifacts, and presentation logic.

### Frontend Architecture

The frontend should use a feature-oriented structure on top of the Vite + React + TypeScript baseline.

The main architectural rules are:

- React Router should handle public navigation
- domain-oriented content modules should own parsing, mapping, and querying behavior for each content area
- shared UI primitives should stay separate from page-level compositions
- state management should remain simple: route state, local component state, and thin shared query helpers unless proven otherwise
- reporting and dashboard views should derive from generated content artifacts, not hand-maintained runtime state
- accessibility and responsive behavior from the UX specification are first-class implementation constraints, not polish tasks

This keeps the codebase understandable and prevents unnecessary global-state or service-layer complexity early in the project.

### Infrastructure and Deployment

Deployment should be immutable, artifact-driven, and static.

The intended deployment model is:

- CI validates content structure, templates, and generated outputs
- CI builds the frontend application and generated data artifacts
- the full static bundle is deployed to GCP static hosting infrastructure fronted by CDN
- pull requests should have preview environments where practical
- production publication happens after merge through the same repeatable pipeline

This preserves low operational cost while giving contributors and reviewers confidence that approved content becomes public through a predictable deployment path.

### Architectural Rationale Summary

These decisions keep the MVP aligned with the core constraints:

- file-based, repository-native operation
- GitHub-centered contribution and review
- Markdown authoring with templates for non-technical contributors
- Macedonian source and presentation model
- static deployment with no database and no in-app auth
- build-time generation for search, reporting, and topic discovery

The main trade-off is that quality and consistency must be enforced through templates, validation, and CI rather than through a CMS admin interface. For this project, that is the correct trade-off because it keeps the system simpler, cheaper, and closer to the team's actual operating model.

## Implementation Patterns & Consistency Rules

### Pattern Categories Defined

**Critical Conflict Points Identified:**
8 areas where AI agents could make incompatible choices:

- content file and slug naming
- Markdown frontmatter schema
- generated JSON artifact format
- React component and file naming
- feature/module folder boundaries
- route and URL conventions
- loading and error handling patterns
- test placement and shared utility placement

### Naming Patterns

**Content and Repository Naming Conventions:**

- Markdown source files use kebab-case file names
- article slugs use kebab-case in URL-safe transliterated form when needed
- one article maps to one Markdown file
- template files use an explicit suffix such as `article-template.md`
- generated artifacts use stable kebab-case file names and directory names

**Examples:**

- `pat-do-fudbalski-stadion.md`
- `article-template.md`
- `topic-summary.json`

**Code Naming Conventions:**

- React components use PascalCase
- hooks use `useX` naming
- functions and variables use camelCase
- constants use UPPER_SNAKE_CASE only for true constants
- TypeScript types and interfaces use PascalCase
- one naming style must be used per concept without parallel variants

**Examples:**

- `ArticleCard.tsx`
- `useArticleSearch.ts`
- `buildTopicSummary`
- `ArticleFrontmatter`

**Route Naming Conventions:**

- public routes use lowercase kebab-case segments
- route params use `:slug` style naming in code
- collection routes use plural nouns and detail routes resolve singular content by slug

**Examples:**

- `/articles`
- `/articles/:slug`
- `/topics/:topicSlug`

### Structure Patterns

**Project Organization:**

- organize application code by feature/domain first, not by technical type alone
- keep shared UI primitives in a dedicated shared UI area
- keep content ingestion, mapping, and query helpers inside domain modules
- keep generated content artifacts outside handwritten UI code
- separate source content, generated data, and frontend rendering concerns clearly

**Recommended High-Level Pattern:**

- `src/app` for app shell, router, and providers
- `src/features` for domain features such as articles, topics, dashboards, and search
- `src/shared` for reusable UI, utilities, types, and helpers
- `src/content` for handwritten content schemas and adapters, not raw article files
- `content/` for source Markdown
- `generated/` for derived JSON and search artifacts

**Test Placement:**

- co-locate unit and component tests with the code they validate using `*.test.ts` and `*.test.tsx`
- keep broader integration or pipeline tests in a dedicated top-level test area only when they span multiple modules

**Static Asset Organization:**

- store reusable public assets in predictable directories by type
- keep article-specific evidence images referenced through structured metadata rather than ad hoc inline paths

### Format Patterns

**Markdown Content Format:**

- every article starts from the approved template
- frontmatter uses a fixed schema and stable field order where practical
- required fields remain simple and editor-friendly for non-technical authors
- body content is authored in Macedonian
- dummy text in templates must be fully replaced before publication

**Preferred Frontmatter Fields:**

- `title`
- `slug`
- `summary`
- `topic`
- `publishedAt`
- `status`
- `featuredImage`
- `tags`

**Generated Data Exchange Format:**

- generated JSON uses camelCase fields
- dates use ISO 8601 strings
- booleans use `true` and `false`
- `null` is preferred over empty placeholder strings when a value is intentionally absent
- lists remain arrays even when containing one item

**Artifact Consumption Shape:**

- page code consumes typed data objects from generated artifacts directly
- if a wrapper becomes necessary later, use `{ data, meta }` for success and `{ error }` for failures

### Communication Patterns

**State Management Patterns:**

- prefer local state first
- promote state only when multiple routes or feature boundaries truly share it
- derived display state comes from source data through selectors/helpers, not duplicated mutable state
- do not introduce a global state library in MVP without a concrete cross-feature need

**Action and Event Naming:**

- internal action names use verb-first camelCase
- analytics or tracking events, if later added, use dot-separated lowercase names

**Examples:**

- `loadArticles`
- `submitSearchQuery`
- `article.opened`
- `topic.filtered`

### Process Patterns

**Loading State Patterns:**

- use explicit names such as `isLoading`, `isSubmitting`, and `isHydrating`
- loading state stays local to the feature unless multiple child components depend on the same source
- use skeletons or reserved layout placeholders to avoid layout shift in public views
- loading, empty, and error states must always be distinct UI states

**Error Handling Patterns:**

- separate contributor/content validation errors from public runtime UI errors
- build-time content errors fail CI validation and block merge when required fields or schema are invalid
- runtime UI errors show calm, human-readable fallback messages in Macedonian
- developer diagnostics remain in logs or dev tooling, not in user-facing copy
- use React error boundaries at page or feature boundaries where localized recovery is possible

**Validation Patterns:**

- validate Markdown frontmatter and content schema during CI
- validate image references, required fields, and slug uniqueness before merge
- validation messages should be understandable to non-technical contributors and point to the exact field that needs correction

### Enforcement Guidelines

**All AI Agents MUST:**

- follow the agreed file naming, route naming, and TypeScript naming conventions
- preserve the separation between source Markdown, generated artifacts, and UI code
- implement loading, empty, and error states consistently for every public data-driven surface
- treat Markdown templates and Macedonian content requirements as architectural rules, not optional conventions

**Pattern Enforcement:**

- document the patterns in architecture and later in contributor/developer documentation
- use schema validation, linting, and CI checks to catch violations early
- reject ad hoc new patterns in implementation unless the architecture is explicitly updated

### Pattern Examples

**Good Examples:**

- a new article is created from `article-template.md`, all placeholder text is replaced, CI validates frontmatter, and the PR is reviewed with a standard template
- a feature folder owns its list, detail, mapper, and test files, while shared UI stays outside the feature
- generated `topic-summary.json` is read through typed helpers rather than parsed ad hoc in components

**Anti-Patterns:**

- mixing `snake_case`, `camelCase`, and PascalCase for the same domain fields
- placing raw Markdown parsing logic directly inside React page components
- inventing inconsistent frontmatter keys between articles
- storing source article content in mixed languages
- allowing placeholder template text to pass validation and publish
- introducing a backend-shaped API abstraction when the runtime only serves static artifacts

## Project Structure & Boundaries

### Complete Project Directory Structure

```text
krklino/
├── README.md
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
├── .gitignore
├── .editorconfig
├── .env.example
├── index.html
├── public/
│   ├── favicon.svg
│   ├── social/
│   │   └── og-default.jpg
│   └── icons/
│       └── site-icon.svg
├── content/
│   ├── articles/
│   │   ├── article-template.md
│   │   └── README.md
│   ├── topics/
│   │   └── topics.json
│   ├── authors/
│   │   └── authors.json
│   ├── media/
│   │   └── articles/
│   └── requests/
│       └── request-template.md
├── generated/
│   ├── articles/
│   │   └── index.json
│   ├── topics/
│   │   └── index.json
│   ├── dashboards/
│   │   └── summary.json
│   ├── search/
│   │   └── search-index.json
│   └── manifests/
│       └── content-manifest.json
├── scripts/
│   ├── content/
│   │   ├── validate-content.ts
│   │   ├── build-articles.ts
│   │   ├── build-topics.ts
│   │   ├── build-search-index.ts
│   │   └── build-dashboards.ts
│   └── release/
│       └── verify-build.ts
├── src/
│   ├── main.tsx
│   ├── app/
│   │   ├── App.tsx
│   │   ├── router.tsx
│   │   ├── layouts/
│   │   │   ├── RootLayout.tsx
│   │   │   └── ContentLayout.tsx
│   │   ├── providers/
│   │   │   └── ErrorBoundaryProvider.tsx
│   │   └── styles/
│   │       ├── index.css
│   │       ├── tokens.css
│   │       └── prose.css
│   ├── content/
│   │   ├── schemas/
│   │   │   ├── articleSchema.ts
│   │   │   ├── topicSchema.ts
│   │   │   └── searchSchema.ts
│   │   ├── adapters/
│   │   │   ├── articleAdapter.ts
│   │   │   ├── topicAdapter.ts
│   │   │   └── dashboardAdapter.ts
│   │   └── queries/
│   │       ├── loadArticles.ts
│   │       ├── loadTopics.ts
│   │       ├── loadSearchIndex.ts
│   │       └── loadDashboardSummary.ts
│   ├── features/
│   │   ├── articles/
│   │   │   ├── components/
│   │   │   │   ├── ArticleCard.tsx
│   │   │   │   ├── ArticleMeta.tsx
│   │   │   │   └── FeaturedArticle.tsx
│   │   │   ├── pages/
│   │   │   │   ├── ArticlesPage.tsx
│   │   │   │   └── ArticleDetailPage.tsx
│   │   │   ├── model/
│   │   │   │   ├── articleTypes.ts
│   │   │   │   └── articleSelectors.ts
│   │   │   └── ArticleCard.test.tsx
│   │   ├── topics/
│   │   │   ├── components/
│   │   │   │   ├── TopicHero.tsx
│   │   │   │   └── TopicSummaryCard.tsx
│   │   │   ├── pages/
│   │   │   │   ├── TopicsPage.tsx
│   │   │   │   └── TopicDetailPage.tsx
│   │   │   ├── model/
│   │   │   │   └── topicSelectors.ts
│   │   │   └── TopicSummaryCard.test.tsx
│   │   ├── dashboards/
│   │   │   ├── components/
│   │   │   │   ├── MetricCard.tsx
│   │   │   │   ├── ProgressChart.tsx
│   │   │   │   └── EvidenceStrip.tsx
│   │   │   ├── pages/
│   │   │   │   └── DashboardPage.tsx
│   │   │   ├── model/
│   │   │   │   └── dashboardSelectors.ts
│   │   │   └── MetricCard.test.tsx
│   │   ├── search/
│   │   │   ├── components/
│   │   │   │   ├── SearchBox.tsx
│   │   │   │   └── SearchResultsList.tsx
│   │   │   ├── pages/
│   │   │   │   └── SearchPage.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useArticleSearch.ts
│   │   │   └── SearchBox.test.tsx
│   │   └── home/
│   │       ├── components/
│   │       │   ├── HeroSection.tsx
│   │       │   ├── TopicGrid.tsx
│   │       │   └── LatestArticlesList.tsx
│   │       └── pages/
│   │           └── HomePage.tsx
│   ├── shared/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Container.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── ErrorState.tsx
│   │   │   ├── LoadingBlock.tsx
│   │   │   └── SectionHeading.tsx
│   │   ├── lib/
│   │   │   ├── formatDate.ts
│   │   │   ├── slugify.ts
│   │   │   └── assertNever.ts
│   │   ├── types/
│   │   │   ├── content.ts
│   │   │   └── routes.ts
│   │   └── config/
│   │       └── siteConfig.ts
│   └── vite-env.d.ts
├── tests/
│   ├── integration/
│   │   ├── content-pipeline.test.ts
│   │   └── routing.test.tsx
│   ├── e2e/
│   │   └── public-browsing.spec.ts
│   └── fixtures/
│       └── sample-article.md
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md
│   ├── ISSUE_TEMPLATE/
│   │   └── content-request.yml
│   └── workflows/
│       ├── ci.yml
│       ├── preview.yml
│       └── deploy.yml
├── docs/
│   ├── content-model.md
│   ├── contributor-guide.md
│   ├── editorial-workflow.md
│   └── deployment.md
└── dist/
```

### Architectural Boundaries

**API Boundaries:**

- no custom runtime backend API in MVP
- the browser reads static generated artifacts from `generated/`
- content build scripts are the only layer allowed to transform raw Markdown into runtime-ready data
- React pages must not parse raw Markdown files directly

**Component Boundaries:**

- `src/features` owns domain behavior and page composition
- `src/shared` owns reusable primitives and low-level helpers
- `src/content` owns schemas, adapters, and typed loaders for generated artifacts
- `src/app` owns app shell, routing, layouts, and top-level error handling

**Service Boundaries:**

- `scripts/content` is the build-time content service boundary
- `src/content/queries` is the runtime read boundary for generated content
- CI workflows in `.github/workflows` are the publication and validation boundary
- GitHub PR review is the editorial governance boundary

**Data Boundaries:**

- `content/` contains human-authored source files
- `generated/` contains machine-derived artifacts only
- `src/` contains application code only
- `public/` contains static assets that do not require generation

### Requirements to Structure Mapping

**Feature/FR Mapping:**

- public article browsing and article detail:
  - `content/articles/`
  - `generated/articles/`
  - `src/features/articles/`
- topic/category browsing:
  - `content/topics/`
  - `generated/topics/`
  - `src/features/topics/`
- search:
  - `generated/search/`
  - `src/content/queries/loadSearchIndex.ts`
  - `src/features/search/`
- dashboard/reporting and visible progress:
  - `generated/dashboards/`
  - `src/features/dashboards/`
- homepage/public discovery:
  - `src/features/home/`
- contributor authoring templates:
  - `content/articles/article-template.md`
  - `.github/PULL_REQUEST_TEMPLATE.md`
  - `docs/contributor-guide.md`

**Cross-Cutting Concerns:**

- Macedonian language policy:
  - `content/`
  - `src/shared/config/siteConfig.ts`
  - CI validation in `scripts/content/validate-content.ts`
- validation and schema enforcement:
  - `src/content/schemas/`
  - `scripts/content/validate-content.ts`
  - `.github/workflows/ci.yml`
- accessibility and UX consistency:
  - `src/shared/ui/`
  - `src/app/styles/`
  - feature-level page/components
- static deployment:
  - `vite.config.ts`
  - `.github/workflows/deploy.yml`
  - `dist/`

### Integration Points

**Internal Communication:**

- build scripts read from `content/` and write to `generated/`
- runtime query loaders in `src/content/queries/` read generated JSON and return typed models
- feature pages consume typed query outputs and render through shared UI primitives
- shared utilities in `src/shared/lib/` remain dependency-light and framework-agnostic where possible

**External Integrations:**

- GitHub for authoring, PR review, templates, and workflow orchestration
- GCP static hosting/CDN for deployment
- optional analytics only as a later additive integration, not an MVP structural dependency

**Data Flow:**

- author edits Markdown template in GitHub
- PR opened with review template
- CI validates Markdown, frontmatter, slugs, and assets
- build scripts generate runtime artifacts
- Vite builds the public app
- deploy workflow publishes the static bundle
- public app reads generated artifacts for rendering, search, and reporting

### File Organization Patterns

**Configuration Files:**

- root-level config files define toolchain behavior only
- site-level app config stays in `src/shared/config/`
- contributor/editorial process docs live in `docs/`, not mixed into source folders

**Source Organization:**

- app shell in `src/app/`
- domain code in `src/features/`
- typed content access in `src/content/`
- shared reusable primitives, utilities, and types in `src/shared/`

**Test Organization:**

- component and feature unit tests are co-located
- cross-feature integration and pipeline tests live in `tests/integration/`
- browser-level public flow tests live in `tests/e2e/`

**Asset Organization:**

- stable public assets go in `public/`
- article evidence assets go under `content/media/articles/`
- generated output never becomes the manual source of truth for assets

### Development Workflow Integration

**Development Server Structure:**

- Vite serves the public app locally from `src/`
- local development should depend on generated artifacts being present, produced by the content scripts

**Build Process Structure:**

- content validation runs before artifact generation
- artifact generation runs before the Vite production build
- the final deployable bundle combines `dist/` app assets with generated runtime content outputs as needed by the chosen deploy pipeline

**Deployment Structure:**

- PR workflow runs validation and preview checks
- merge-to-main builds immutable artifacts and deploys them
- deployment never writes back into `content/`; source remains Git-authored only

## Architecture Validation Results

### Coherence Validation ✅

**Decision Compatibility:**
The architecture decisions are coherent and mutually compatible.

- Vite, React 19.2, TypeScript 6.x, and Tailwind CSS 4.2 form a compatible frontend stack for a static-first application
- the no-database and no in-app-auth constraints align with the GitHub-centered editorial workflow and static GCP deployment model
- Markdown authoring, generated JSON artifacts, and a typed content-access layer are consistent with the chosen repository-native publishing approach
- the architecture does not contain conflicting assumptions such as SSR dependence, backend APIs, or runtime persistence

**Pattern Consistency:**
The implementation patterns support the architecture decisions correctly.

- naming conventions are internally consistent across content, routes, code, and generated artifacts
- the Markdown, Macedonian-language, and PR-template rules reinforce the contributor workflow defined earlier
- error handling, loading states, and validation patterns fit a static React application with build-time content checks
- the chosen patterns reduce the risk of AI agents implementing the same domain in incompatible ways

**Structure Alignment:**
The project structure supports the architecture directly.

- the separation between `content/`, `generated/`, and `src/` enforces the intended build-time/runtime boundary
- the feature-oriented frontend structure matches the chosen React architecture and implementation patterns
- CI, preview, and deploy workflows are placed in the right governance boundary under `.github/workflows`
- contributor templates, docs, and validation scripts are positioned to support non-technical authors without leaking content-processing concerns into page components

### Requirements Coverage Validation ✅

**Feature Coverage:**
All major functional areas from the PRD are architecturally supported.

- article publishing and public browsing are covered by the content, generated artifacts, and articles feature module
- topic/category discovery is covered by topic source data, generated topic indexes, and topic feature modules
- search is covered through build-time search index generation and runtime search feature consumption
- reporting and visible public progress are supported by generated dashboard summaries and dedicated dashboard UI modules
- contributor PR-based authoring is supported through Markdown templates, PR templates, CI validation, and GitHub review workflow

**Functional Requirements Coverage:**
All identified functional requirement categories have architectural support.

- structured content ingestion is supported through repository-managed Markdown and validation/build scripts
- review and approval workflow is supported through GitHub PR governance and CI enforcement
- public rendering is supported through React route structure and generated artifact access
- search and topic discovery are supported without adding backend infrastructure
- future request/PDF functionality remains architecturally isolatable under the existing repository-and-pipeline model

**Non-Functional Requirements Coverage:**
All major NFRs are addressed architecturally.

- low-cost static deployment is covered by Vite build output and GCP static hosting
- no database and no in-app role system are explicitly preserved
- Macedonian public interface and Macedonian source content are explicitly supported
- maintainability for non-technical contributors is addressed through Markdown templates, PR templates, and validation feedback
- accessibility and responsive behavior are incorporated as first-class implementation constraints
- security is covered appropriately for MVP through GitHub permissions, CI controls, sanitized rendering, and static-site headers

### Implementation Readiness Validation ✅

**Decision Completeness:**
The critical architectural decisions are complete enough to guide implementation.

- the technology stack is specified with versions or stable baselines
- content authoring, language policy, review workflow, deployment model, and frontend architecture are defined
- the architecture clearly states what should not be introduced in MVP, which is important for scope control
- the first implementation priority is already identified: initializing the project from the chosen Vite starter

**Structure Completeness:**
The project structure is specific enough for AI-guided implementation.

- root config, source directories, content directories, generated artifacts, scripts, tests, CI workflows, and docs are all defined
- architectural boundaries between authored content, generated data, and runtime UI are explicit
- integration points and data flow are documented
- the structure gives implementation agents clear placement rules for new code

**Pattern Completeness:**
The implementation patterns are sufficient to reduce cross-agent conflicts.

- naming, format, structure, communication, validation, loading, and error-handling patterns are documented
- the most likely conflict points for AI agents have been addressed
- good examples and anti-patterns provide practical guidance
- enforcement expectations through CI and documentation are clear

### Gap Analysis Results

**Critical Gaps:**
- no critical gaps found

**Important Gaps:**
- the exact package choice for Markdown parsing, frontmatter validation, and client-side search is not yet specified
- the exact preview deployment mechanism for pull requests is not yet specified
- the post-MVP request/PDF pipeline is intentionally deferred and will need its own follow-up architecture when activated

These are not blockers for MVP architecture because they can be resolved in implementation stories without changing the core architectural model.

**Nice-to-Have Gaps:**
- contributor documentation examples could later include one fully worked article example in Macedonian
- CI validation output examples could later be documented for contributors
- a design-token reference could later be added to complement the UX specification for implementation consistency

### Validation Issues Addressed

No blocking validation issues were found.

The only remaining open items are implementation-level tool selections and future-scope extensions, both of which are acceptable to defer because the architecture already defines the governing boundaries they must fit within.

### Architecture Completeness Checklist

**✅ Requirements Analysis**

- [x] Project context thoroughly analyzed
- [x] Scale and complexity assessed
- [x] Technical constraints identified
- [x] Cross-cutting concerns mapped

**✅ Architectural Decisions**

- [x] Critical decisions documented with versions
- [x] Technology stack fully specified
- [x] Integration patterns defined
- [x] Performance considerations addressed

**✅ Implementation Patterns**

- [x] Naming conventions established
- [x] Structure patterns defined
- [x] Communication patterns specified
- [x] Process patterns documented

**✅ Project Structure**

- [x] Complete directory structure defined
- [x] Component boundaries established
- [x] Integration points mapped
- [x] Requirements to structure mapping complete

### Architecture Readiness Assessment

**Overall Status:** READY FOR IMPLEMENTATION

**Confidence Level:** High

**Key Strengths:**
- strong alignment between product constraints and technical approach
- clear repository-native authoring model for non-technical contributors
- clean separation between source content, generated artifacts, and public application code
- low operational complexity with static deployment and GitHub-centered governance
- good implementation guidance for AI agents through explicit patterns and boundaries

**Areas for Future Enhancement:**
- select concrete implementation libraries for Markdown parsing, validation, and search
- define the future request/PDF subsystem when it becomes active scope
- expand contributor documentation with worked examples after initial implementation

### Implementation Handoff

**AI Agent Guidelines:**

- follow the architecture decisions exactly as documented
- preserve the separation between authored Markdown, generated artifacts, and runtime UI code
- use the naming, validation, loading, and error-handling patterns consistently
- treat Macedonian authoring and PR-template-driven contribution as architectural requirements, not optional workflow preferences

**First Implementation Priority:**
Initialize the project with the approved starter:

```bash
npm create vite@latest krklino -- --template react-ts
```