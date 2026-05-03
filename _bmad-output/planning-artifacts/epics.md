---
stepsCompleted:
  - 1
  - 2
  - 3
  - 4
inputDocuments:
  - /Users/ilchebedelovski/Development/projects/github.com/ilchebedelovski/krklino/_bmad-output/planning-artifacts/prd.md
  - /Users/ilchebedelovski/Development/projects/github.com/ilchebedelovski/krklino/_bmad-output/planning-artifacts/architecture.md
  - /Users/ilchebedelovski/Development/projects/github.com/ilchebedelovski/krklino/_bmad-output/planning-artifacts/ux-design-specification.md
workflowType: 'epics'
lastStep: 4
status: 'complete'
completedAt: '2026-05-02'
project_name: 'krklino'
---

# krklino - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for krklino, decomposing the requirements from the PRD, UX Design, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

FR1: The system shall publish a public website where citizens can view approved civic updates as structured articles.

FR2: Citizens shall be able to browse recent published updates without needing prior knowledge of the system structure.

FR3: Citizens shall be able to browse updates by topic or category such as infrastructure, culture, sports, ecology, and similar local issues.

FR4: Citizens shall be able to search for updates, topics, or specific civic issues.

FR5: The public experience shall present visible progress through supporting tables, dashboards, pie charts, and similar lightweight visual summaries.

FR6: Contributors shall be able to create a new public update using a standard article structure/template through GitHub without local application setup.

FR7: Contributors shall be able to submit new or updated content through a GitHub pull request workflow.

FR8: Contributors shall be able to receive review feedback, correct invalid or incomplete submissions, and resubmit changes within the same pull request.

FR9: Admin reviewers shall be able to review, request changes, approve, and merge content updates through standard GitHub pull request review.

FR10: Approved content shall be published automatically after merge through the static deployment pipeline.

FR11: Admin reviewers shall have lightweight operational confirmation that approved content was built and published correctly.

FR12: The MVP shall support one primary newspaper-style article content type for public updates.

FR13: The platform shall measure and expose core output/activity indicators such as published updates, active contributors, topic activity, and related progress signals.

FR14: Post-MVP, the platform shall support structured formal request documents and PDF artifact generation through the same repository-driven review model.

### NonFunctional Requirements

NFR1: The solution shall remain fully file-based inside the repository.

NFR2: The MVP shall not require a database.

NFR3: The MVP shall not include an in-app user or role management system.

NFR4: GitHub pull requests shall be the contribution and review mechanism.

NFR5: The product shall deploy as static assets with minimal hosting cost and remain suitable for GCP bucket/static hosting infrastructure.

NFR6: Public site content and interface copy shall be presented in Macedonian.

NFR7: Source article content shall also be authored in Macedonian.

NFR8: Content structures and workflows shall remain maintainable for non-developer contributors.

NFR9: The public web experience shall be mobile-first and responsive across phone, tablet, and desktop breakpoints.

NFR10: The product shall meet WCAG 2.2 AA accessibility expectations for navigation, reading, search, charts, and contributor guidance patterns.

NFR11: The public experience shall feel calm, readable, trustworthy, and performant rather than dense or bureaucratic.

NFR12: Security controls shall fit a static public application model, including safe content rendering, CI validation, branch protections, and static-site security headers.

NFR13: The operating model shall remain lightweight, low-cost, and avoid paid backend dependencies for MVP.

### Additional Requirements

- Epic 1 Story 1 must initialize the project with the approved starter template: `npm create vite@latest krklino -- --template react-ts`.
- The frontend stack baseline is Vite, React 19.2, TypeScript 6.x, Tailwind CSS 4.2, and Node.js 20.19+ or 22.12+.
- The repository is the system of record; authored content stays in source files and runtime data is generated at build time.
- Source content must be stored as Markdown files using predefined templates with placeholder text that authors replace.
- The initial article template must include stable frontmatter fields including `title`, `slug`, `summary`, `topic`, `publishedAt`, `status`, `featuredImage`, and `tags`.
- Generated runtime artifacts must be normalized JSON with camelCase fields, ISO 8601 dates, and stable artifact locations.
- MVP must not introduce a custom runtime backend API; the public app reads generated static artifacts from same-origin assets.
- Search must be implemented through a generated client-consumable search index rather than a server-side search service.
- The runtime must use a typed content access layer so React pages do not parse raw Markdown directly.
- React Router should handle public navigation and the frontend codebase should remain feature-oriented.
- CI must validate content structure, required fields, slug uniqueness, image references, and generated outputs before merge.
- GitHub permissions, PR review, branch protections, and CI form the governance model instead of in-app auth.
- Deployment must be immutable, artifact-driven, static, and compatible with GCP static hosting/CDN.
- Pull request preview environments are desirable where practical, but production publishing occurs after merge through the same repeatable pipeline.
- The architecture must preserve separation between `content/`, `generated/`, and `src/` so authored content, build outputs, and UI code do not blur together.
- The post-MVP request/PDF workflow should remain architecturally isolated from MVP implementation work unless explicitly brought forward.

### UX Design Requirements

UX-DR1: The homepage shall let citizens understand what is happening in the town within seconds through visible recent activity, topic entry points, and progress summaries.

UX-DR2: The public experience shall follow a mobile-first responsive strategy with clear behavior across mobile, tablet, and desktop layouts.

UX-DR3: Top-level navigation shall stay small, plain-language, and centered around recent updates, topics, search, progress/summaries, and contextual/about information if needed.

UX-DR4: Topic browsing shall use stable, civic plain-language labels and consistent overview-to-detail navigation patterns across homepage, topic pages, and articles.

UX-DR5: Search shall be simple, predictable, forgiving, and clearly scoped for non-technical users, with grouped results and recovery-oriented empty states.

UX-DR6: The public visual direction shall follow the chosen Progress Dashboard direction, with metrics and structured summaries leading the experience.

UX-DR7: Images shall be used only occasionally as evidence-oriented supporting elements; the product must remain information-first and not become image-led.

UX-DR8: The design system implementation shall use a light visual foundation with strong readability, calm spacing, civic-blue primary emphasis, restrained status colors, and accessible contrast.

UX-DR9: Typography and spacing shall prioritize public readability, including slightly larger default body sizes, generous line-height, and clear hierarchy for article reading and scanning.

UX-DR10: The product shall implement reusable UI modules identified in the UX specification, including Progress Summary Card, Topic Navigation Block, Civic Update Card, Evidence Snapshot Module, Search Results Group, and Contributor Guidance Panel.

UX-DR11: Buttons, forms, feedback, navigation, empty states, loading states, and error states shall follow consistent, calm, non-punitive interaction patterns across the product.

UX-DR12: Public charts, summaries, and status signals shall never rely on color alone and must include text labels or explanations.

UX-DR13: All critical user flows shall be keyboard accessible, support visible focus states, and remain understandable to screen-reader and older users.

UX-DR14: Contributor-facing guidance patterns shall make template usage, required fields, review expectations, and recovery from mistakes explicit and low-friction.

UX-DR15: The contributor correction flow shall preserve the same pull request as the recovery container and present review feedback in a manageable, non-shaming way.

### FR Coverage Map

FR1: Epic 1 - Public website for approved civic updates
FR2: Epic 1 - Recent updates browsing and fast orientation
FR3: Epic 2 - Topic/category browsing
FR4: Epic 3 - Search and discovery
FR5: Epic 1 - Public progress summaries, tables, and charts
FR6: Epic 4 - Create updates from standard GitHub template
FR7: Epic 4 - Submit content through GitHub pull requests
FR8: Epic 4 - Correct and resubmit changes within the same PR
FR9: Epic 4 - Reviewer approval and merge workflow
FR10: Epic 1 - Automatic publish-on-merge behavior
FR11: Epic 4 - Operational confirmation of successful publication
FR12: Epic 2 - One primary newspaper-style article type in MVP
FR13: Epic 4 - Output/activity measurement and operational indicators
FR14: Epic 4 - Post-MVP structured request/PDF workflow placeholder and extensibility

## Epic List

### Epic 1: Public Progress Foundation
Citizens can visit a live public site, understand what the platform is about, browse recent updates, and view the first structured evidence of civic activity through a clear homepage and core navigation.
**FRs covered:** FR1, FR2, FR5, FR10

### Epic 2: Topic and Article Exploration
Citizens can explore the public record in more depth through topic/category browsing, article detail pages, and evidence-oriented update presentation.
**FRs covered:** FR3, FR12

### Epic 3: Search and Public Discovery
Citizens can find relevant content quickly through search, grouped results, and recovery-friendly discovery flows.
**FRs covered:** FR4

### Epic 4: Contributor Publishing and Governance Workflow
Contributors and reviewers can create, validate, review, approve, publish, and confirm civic updates through the GitHub-centered Markdown workflow, with measurable operational visibility.
**FRs covered:** FR6, FR7, FR8, FR9, FR11, FR13, FR14

## Epic 1: Public Progress Foundation

Citizens can visit a live public site, understand what the platform is about, browse recent updates, and view the first structured evidence of civic activity through a clear homepage and core navigation.

### Story 1.1: Initialize the Public App Foundation

As a developer,
I want the approved frontend starter and content pipeline foundation initialized,
So that the public site can be built on a stable static-first architecture.

**Acceptance Criteria:**

**Given** the repository does not yet contain the MVP application shell
**When** the project is initialized
**Then** it uses the approved Vite React TypeScript starter and Tailwind integration
**And** the baseline structure separates source content, generated artifacts, and runtime UI code.

**Given** the MVP architecture requires static artifact consumption
**When** the app foundation is implemented
**Then** it includes a typed content access layer boundary for generated data
**And** page components do not parse raw Markdown directly.

**Given** Macedonian is the default product language
**When** the app shell is configured
**Then** the baseline site configuration supports Macedonian public labels and content rendering
**And** the implementation preserves mobile-first and accessibility-first defaults.

### Story 1.2: Build the Homepage Shell and Primary Navigation

As a citizen,
I want a clear homepage and simple primary navigation,
So that I can understand what the platform is and where to go next within seconds.

**Acceptance Criteria:**

**Given** a first-time visitor lands on the homepage
**When** the page loads
**Then** the site presents a clear civic-progress overview with obvious entry points to recent updates, topics, search, and progress summaries
**And** the structure matches the chosen Progress Dashboard direction.

**Given** the product targets broad public audiences
**When** primary navigation is implemented
**Then** labels are plain-language and consistent
**And** navigation works on mobile, tablet, and desktop.

**Given** accessibility is a core requirement
**When** the homepage shell is delivered
**Then** landmarks, heading hierarchy, keyboard navigation, and visible focus states are present
**And** no critical understanding depends on color alone.

### Story 1.3: Render Recent Updates from Generated Content Artifacts

As a citizen,
I want to see recent civic updates on the homepage,
So that I can quickly understand what activity is happening now.

**Acceptance Criteria:**

**Given** generated article artifacts are available
**When** the homepage loads
**Then** it renders a recent updates section from those artifacts
**And** each update shows consistent metadata such as title, topic, date, and summary.

**Given** the architecture requires static runtime data
**When** recent updates are displayed
**Then** the UI reads typed generated data objects
**And** no runtime backend API is required.

**Given** public trust depends on clarity
**When** update cards are presented
**Then** they follow the approved Civic Update Card pattern
**And** loading, empty, and error states are distinct and readable in Macedonian.

### Story 1.4: Render Progress Summary Modules on the Homepage

As a citizen,
I want to see structured progress summaries and evidence blocks,
So that I can understand visible civic activity without reading every article first.

**Acceptance Criteria:**

**Given** generated dashboard or summary artifacts are available
**When** the homepage renders progress information
**Then** it displays summary modules using the approved progress-oriented design direction
**And** the information is understandable at a glance.

**Given** the UX requires metrics-first presentation with occasional evidence imagery only
**When** summary modules are implemented
**Then** metrics and structured summaries lead the layout
**And** any images are optional, evidence-oriented, and never dominant.

**Given** accessibility requirements apply to charts and summaries
**When** progress modules are rendered
**Then** they include text labels or explanations for all visual signals
**And** no chart or status meaning relies on color alone.

### Story 1.5: Publish the Static Site Through the CI/Deploy Pipeline

As an admin reviewer,
I want approved homepage and public-site changes to publish automatically after merge,
So that the public record becomes visible through a reliable static deployment process.

**Acceptance Criteria:**

**Given** an approved pull request is merged
**When** the CI/deploy workflow runs
**Then** the frontend app and generated content artifacts are built into a deployable static bundle
**And** the deployment target remains compatible with GCP static hosting/CDN.

**Given** the product relies on publish-on-merge behavior
**When** the pipeline completes successfully
**Then** the updated public homepage becomes available without manual runtime operations
**And** the workflow provides lightweight confirmation that publication succeeded.

**Given** validation is part of the governance model
**When** the pipeline executes
**Then** invalid content or broken generated outputs fail before deployment
**And** production deployment only proceeds from valid merged changes.

## Epic 2: Topic and Article Exploration

Citizens can explore the public record in more depth through topic/category browsing, article detail pages, and evidence-oriented update presentation.

### Story 2.1: Generate and Render Topic Index Pages

As a citizen,
I want to browse civic updates by topic,
So that I can quickly move into the subject area that matters to me.

**Acceptance Criteria:**

**Given** topic source data and generated topic artifacts are available
**When** a visitor opens the topics area
**Then** the site renders a topic index with stable, plain-language topic labels
**And** each topic entry clearly invites deeper exploration.

**Given** the UX requires understandable civic categorization
**When** topic index pages are implemented
**Then** topic navigation follows the approved Topic Navigation Block pattern
**And** the layout remains readable across mobile, tablet, and desktop.

**Given** accessibility and clarity are core product requirements
**When** topic links are displayed
**Then** focus states, semantic headings, and touch targets are accessible
**And** topic understanding does not rely on color alone.

### Story 2.2: Generate and Render Topic Detail Pages with Grouped Updates

As a citizen,
I want to open a topic and see the related updates grouped clearly,
So that I can understand what has been happening in that area without searching manually.

**Acceptance Criteria:**

**Given** a visitor selects a topic
**When** the topic detail page loads
**Then** it displays topic-specific summaries and related updates from generated artifacts
**And** the structure supports overview-first, detail-second exploration.

**Given** the product should remain evidence-oriented
**When** topic detail content is rendered
**Then** update cards present consistent metadata and summaries
**And** topic pages can include lightweight summary blocks that help interpret activity.

**Given** topic exploration must remain usable for broad public audiences
**When** no updates or limited updates exist for a topic
**Then** the page provides a clear empty or low-content state
**And** the visitor is guided toward related topics or recent updates.

### Story 2.3: Generate and Render Article Detail Pages

As a citizen,
I want to open a full civic update article,
So that I can understand the details, context, and significance of a specific activity.

**Acceptance Criteria:**

**Given** a generated article artifact exists
**When** a visitor opens an article detail page
**Then** the page renders the full article content with title, date, topic, summary context, and supporting metadata
**And** the reading experience is optimized for Macedonian content readability.

**Given** the article model is the core MVP content type
**When** article detail pages are implemented
**Then** they support the standard newspaper-style content structure
**And** the page uses typed generated data rather than raw Markdown parsing in the UI.

**Given** accessibility and mobile readability are required
**When** article pages are viewed on different screen sizes
**Then** typography, spacing, heading hierarchy, and focus behavior remain clear
**And** long-form content remains easy to scan and read.

### Story 2.4: Add Evidence-Oriented Article and Topic Presentation Patterns

As a citizen,
I want topic and article pages to present supporting evidence clearly,
So that I can trust that the reported progress is concrete and not just narrative.

**Acceptance Criteria:**

**Given** the chosen UX direction is metrics-first with occasional supporting images
**When** topic and article presentation patterns are implemented
**Then** evidence modules, summaries, and optional supporting images reinforce the content
**And** images remain occasional and never dominate the layout.

**Given** the UX specification identifies reusable custom components
**When** article and topic views are completed
**Then** they use the approved Civic Update Card, Progress Summary Card, and Evidence Snapshot patterns where relevant
**And** repeated interaction states remain visually and behaviorally consistent.

**Given** trust depends on understandable visual reporting
**When** evidence-oriented patterns are shown
**Then** charts, metrics, and status indicators include text explanation
**And** users can interpret the content without relying on color or prior technical knowledge.

## Epic 3: Search and Public Discovery

Citizens can find relevant content quickly through search, grouped results, and recovery-friendly discovery flows.

### Story 3.1: Generate the Search Index from Published Content Artifacts

As a developer,
I want a build-time search index generated from public content,
So that citizens can search the site without requiring a backend search service.

**Acceptance Criteria:**

**Given** published article and topic artifacts exist
**When** the content generation pipeline runs
**Then** it produces a client-consumable search index artifact for the public app
**And** the artifact uses the approved static data format and location conventions.

**Given** the architecture forbids a runtime backend API for MVP
**When** search support is implemented
**Then** the search solution works entirely from generated static assets
**And** no server-side query service is introduced.

**Given** search quality depends on understandable public data
**When** the index is generated
**Then** it includes the fields needed for useful discovery such as titles, summaries, topics, and relevant article metadata
**And** the content remains aligned with Macedonian source material.

### Story 3.2: Build the Search Page and Query Interaction

As a citizen,
I want to search for a topic, issue, or update from the public site,
So that I can quickly find the information most relevant to me.

**Acceptance Criteria:**

**Given** a visitor opens the search experience
**When** the search page loads
**Then** it provides a simple, clearly labeled search input in Macedonian
**And** the interaction remains understandable for non-technical users.

**Given** a user enters a search query
**When** the search interaction runs
**Then** results are produced from the generated search index
**And** the page does not depend on any runtime backend service.

**Given** accessibility and mobile usability are required
**When** the search interface is implemented
**Then** labels, focus states, keyboard operation, and touch targets are accessible
**And** the page remains clear across mobile, tablet, and desktop layouts.

### Story 3.3: Render Grouped Search Results and Recovery States

As a citizen,
I want search results and no-result states to be easy to understand,
So that search helps me continue exploring instead of reaching a dead end.

**Acceptance Criteria:**

**Given** a search query returns matches
**When** results are displayed
**Then** they are grouped or structured in a way that helps users understand what kind of content they found
**And** each result clearly links to the relevant article, topic, or public content destination.

**Given** the UX requires recovery-friendly discovery flows
**When** a search returns no results or weak results
**Then** the page provides a helpful empty state in Macedonian
**And** it suggests related topics, recent updates, or broader navigation paths.

**Given** the UX specification defines a Search Results Group pattern
**When** results are rendered
**Then** loading, results, partial results, and empty states follow that consistent pattern
**And** highlighted relevance cues remain readable and non-disruptive.

## Epic 4: Contributor Publishing and Governance Workflow

Contributors and reviewers can create, validate, review, approve, publish, and confirm civic updates through the GitHub-centered Markdown workflow, with measurable operational visibility.

### Story 4.1: Create the Markdown Article Template and Contributor Guidance

As a contributor,
I want a predefined Markdown article template and clear guidance,
So that I can create a valid new civic update by replacing placeholder text instead of inventing the structure myself.

**Acceptance Criteria:**

**Given** contributors work through GitHub without local setup
**When** they start a new public update
**Then** a standard Markdown article template is available in the repository
**And** it includes the required frontmatter and clearly replaceable placeholder content in Macedonian.

**Given** contributors are not highly technical users
**When** contributor guidance is provided
**Then** it explains required fields, content expectations, and common mistakes in plain language
**And** it supports the approved contributor guidance pattern.

**Given** Macedonian is the source language requirement
**When** the article template and guidance are delivered
**Then** they support Macedonian authoring as the default
**And** the workflow does not assume English-first content entry.

### Story 4.2: Add CI Validation for Content Structure and Submission Quality

As an admin reviewer,
I want invalid or incomplete content submissions to fail automatically in CI,
So that review effort focuses on editorial quality rather than catching basic structural mistakes manually.

**Acceptance Criteria:**

**Given** a contributor opens or updates a pull request
**When** CI validation runs
**Then** it checks required frontmatter fields, slug uniqueness, schema validity, and referenced assets
**And** invalid submissions fail before merge.

**Given** contributors need recoverable feedback
**When** CI reports validation problems
**Then** the messages identify the specific field or content issue that must be fixed
**And** the feedback is understandable enough for non-technical contributors to act on it.

**Given** the architecture requires safe and consistent content handling
**When** validation is implemented
**Then** it enforces the agreed Markdown and generated-artifact rules
**And** it helps prevent placeholder text or malformed source content from being published.

### Story 4.3: Add GitHub PR Templates and Reviewer Workflow Support

As an admin reviewer,
I want consistent PR submission and review structure,
So that contributor updates arrive with the metadata and checklist needed for reliable approval.

**Acceptance Criteria:**

**Given** contributors submit changes through GitHub pull requests
**When** they open a PR for a content update
**Then** a predefined PR template guides them to provide the expected information
**And** the template supports a repeatable review process.

**Given** reviewer governance happens in GitHub rather than in-app
**When** reviewer workflow support is implemented
**Then** the repository includes the templates or workflow guidance needed for request-changes, approval, and merge decisions
**And** the publishing model remains GitHub-centered.

**Given** the workflow must remain lightweight
**When** PR support is delivered
**Then** it avoids introducing a separate admin interface
**And** it fits naturally into the existing GitHub review model.

### Story 4.4: Support Contributor Correction and Resubmission Flow

As a contributor,
I want to understand what is wrong in a rejected or incomplete submission and fix it in the same PR,
So that I can recover confidently without starting over.

**Acceptance Criteria:**

**Given** a reviewer or CI identifies problems in a submission
**When** the contributor returns to the open PR
**Then** the correction path is clear and stays within the same pull request
**And** the contributor can revise the content without restarting the workflow.

**Given** the UX requires recovery without shame
**When** contributor correction support is implemented
**Then** review and validation feedback are presented as actionable guidance
**And** the process feels manageable rather than punitive.

**Given** contributors rely on templates and guidance
**When** they revise a submission
**Then** they can use the same documentation and structural expectations to fix the issue
**And** the workflow reinforces confidence rather than confusion.

### Story 4.5: Add Publication Confirmation and Operational Reporting

As an admin reviewer,
I want lightweight confirmation that approved changes were published and basic output indicators are visible,
So that I can trust the workflow and monitor activity over time.

**Acceptance Criteria:**

**Given** an approved PR is merged and deployed
**When** the publication workflow completes
**Then** reviewers have lightweight confirmation that the public update was built and published successfully
**And** operational visibility does not require a complex admin backend.

**Given** the product should measure output and activity
**When** operational reporting is implemented
**Then** the system can derive or expose core indicators such as published update counts, topic activity, or approved contribution activity
**And** those indicators remain compatible with the static architecture.

**Given** the product must remain lightweight
**When** publication confirmation and reporting are added
**Then** they rely on generated/static outputs or workflow status signals
**And** they do not introduce a runtime database or admin service.

### Story 4.6: Define the Post-MVP Request/PDF Extension Boundary

As a product owner,
I want the future request/PDF workflow clearly bounded in the implementation plan,
So that MVP development stays focused while preserving a clean path for later expansion.

**Acceptance Criteria:**

**Given** formal requests and PDF artifacts are explicitly post-MVP
**When** the contributor workflow epic is completed
**Then** the implementation documents identify this capability as deferred scope
**And** the MVP implementation does not partially introduce it in a way that complicates the current architecture.

**Given** future expansion is expected
**When** the extension boundary is documented
**Then** it is clear where request templates and PDF generation would integrate later
**And** current MVP stories remain independent of that future subsystem.

**Given** scope discipline is important
**When** the team reviews the epic output
**Then** the post-MVP request/PDF capability is visible in planning
**And** it does not block completion of the MVP publishing workflow.