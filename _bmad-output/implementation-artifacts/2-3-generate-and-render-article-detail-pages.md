# Story 2.3: Generate and Render Article Detail Pages

Status: review

## Story
As a citizen, I want to open a full civic update article, so that I can understand its details and context.

## Acceptance Criteria
1. `/novosti/:slug` renders title, date, topic, summary, and article content from generated artifacts.
2. The page uses typed generated data rather than raw Markdown parsing.
3. Long-form reading is responsive, scannable, and Macedonian-first.
4. Heading hierarchy and focus behavior remain accessible.

## Tasks / Subtasks
- [x] Extend the typed article model and loader for detail data (AC: 1, 2)
- [x] Add generated article detail artifacts and `/novosti/:slug` route (AC: 1)
- [x] Implement readable article layout and recovery states (AC: 3, 4)
- [x] Add tests for article loading, missing slugs, and content rendering (AC: 1-4)

## Dev Notes
- Preserve stable article slugs and ISO 8601 dates.
- Do not render untrusted HTML; use normalized structured content.
- Reuse the prose stylesheet.

### References
- [Epic 2 / Story 2.3](_bmad-output/planning-artifacts/epics.md)
- [Architecture content model](_bmad-output/planning-artifacts/architecture.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
