# Story 3.2: Build the Search Page and Query Interaction

Status: review

## Story
As a citizen, I want to search for topics or updates, so that I can find relevant information quickly.

## Acceptance Criteria
1. `/prebaruvanje` provides a clearly labeled Macedonian search input.
2. Queries run entirely against the generated static search index.
3. Labels, focus states, keyboard operation, and touch targets are accessible.
4. Search remains clear across mobile, tablet, and desktop.

## Tasks / Subtasks
- [x] Implement search route and accessible query form (AC: 1, 3, 4)
- [x] Load and query the static search index (AC: 2)
- [x] Add predictable query normalization and result limits (AC: 2)
- [x] Add tests for query behavior and keyboard interaction (AC: 1-4)

## Dev Notes
- Avoid debounce complexity unless it improves responsiveness.
- Keep search state local and file/static-index driven.
- Provide no-result and loading states consistently.

### References
- [Epic 3 / Story 3.2](_bmad-output/planning-artifacts/epics.md)
- [UX search patterns](_bmad-output/planning-artifacts/ux-design-specification.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
