# Story 1.4: Render Progress Summary Modules on the Homepage

Status: review

## Story
As a citizen, I want structured progress summaries and evidence blocks, so that I can understand civic activity without reading every article.

## Acceptance Criteria
1. The homepage renders progress modules derived from generated/static summary data.
2. Metrics and structured summaries lead the layout.
3. Supporting imagery is optional and evidence-oriented.
4. Charts and status signals include text labels and never rely on color alone.

## Tasks / Subtasks
- [x] Add a generated dashboard summary artifact (AC: 1)
- [x] Implement reusable Progress Summary Card modules (AC: 1, 2)
- [x] Include text explanations for every visual or status signal (AC: 4)
- [x] Add tests for summary normalization and accessible rendering (AC: 1-4)

## Dev Notes
- Derive indicators from static artifacts or build-time generated outputs.
- Keep the implementation lightweight; do not add a charting backend or database.
- Follow the Progress Dashboard UX direction.

### References
- [Epic 1 / Story 1.4](_bmad-output/planning-artifacts/epics.md)
- [UX design patterns](_bmad-output/planning-artifacts/ux-design-specification.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
