# Story 2.1: Generate and Render Topic Index Pages

Status: review

## Story
As a citizen, I want to browse civic updates by topic, so that I can move into relevant subject areas.

## Acceptance Criteria
1. A topic index renders stable Macedonian labels from generated topic artifacts.
2. Topic entries link to topic detail routes.
3. The Topic Navigation Block is responsive and accessible.
4. Topic understanding does not rely on color alone.

## Tasks / Subtasks
- [x] Add generated topic index data and typed loader support (AC: 1)
- [x] Implement `/temi` and topic index components (AC: 1-3)
- [x] Add semantic headings, focus states, and touch targets (AC: 3, 4)
- [x] Add tests for topic loading and navigation (AC: 1-4)

## Dev Notes
- Use `loadTopics()` and existing typed content boundaries.
- Preserve `topic.slug` routes and stable plain-language titles.
- Do not parse Markdown or introduce a runtime API.

### References
- [Epic 2 / Story 2.1](_bmad-output/planning-artifacts/epics.md)
- [Architecture frontend and content boundaries](_bmad-output/planning-artifacts/architecture.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
