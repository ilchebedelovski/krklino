# Story 2.2: Generate and Render Topic Detail Pages with Grouped Updates

Status: review

## Story
As a citizen, I want to open a topic and see grouped related updates, so that I can understand that area.

## Acceptance Criteria
1. `/temi/:slug` renders topic summaries and updates from generated artifacts.
2. Updates use consistent cards and overview-first structure.
3. Empty and low-content states offer links to related topics or recent updates.
4. Layout remains responsive and accessible.

## Tasks / Subtasks
- [x] Add topic-detail artifact access (AC: 1)
- [x] Implement topic detail route and grouped update sections (AC: 1, 2)
- [x] Implement empty and low-content recovery states (AC: 3)
- [x] Add tests for valid, missing, and low-content topic states (AC: 1-4)

## Dev Notes
- Keep route behavior predictable for unknown slugs.
- Reuse Civic Update Card and Progress Summary patterns.
- All copy in Macedonian.

### References
- [Epic 2 / Story 2.2](_bmad-output/planning-artifacts/epics.md)
- [UX topic patterns](_bmad-output/planning-artifacts/ux-design-specification.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
