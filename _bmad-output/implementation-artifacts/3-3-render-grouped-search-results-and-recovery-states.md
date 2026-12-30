# Story 3.3: Render Grouped Search Results and Recovery States

Status: review

## Story
As a citizen, I want grouped search results and helpful no-result states, so that search remains useful.

## Acceptance Criteria
1. Matches are grouped into recognizable article/topic result groups.
2. Each result links to the relevant article or topic destination.
3. No-result and weak-result states are Macedonian and suggest next paths.
4. Loading, results, partial results, and empty states use consistent patterns.

## Tasks / Subtasks
- [x] Add grouped Search Results components (AC: 1, 2, 4)
- [x] Add highlighted relevance cues that remain readable (AC: 1, 4)
- [x] Add no-result, partial-result, and loading recovery states (AC: 3, 4)
- [x] Add tests for grouping and recovery flows (AC: 1-4)

## Dev Notes
- Avoid disruptive highlighting; use plain text labels or restrained emphasis.
- Empty states must link to topics or recent updates.

### References
- [Epic 3 / Story 3.3](_bmad-output/planning-artifacts/epics.md)
- [UX recovery patterns](_bmad-output/planning-artifacts/ux-design-specification.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
