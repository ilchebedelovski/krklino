# Story 1.3: Render Recent Updates from Generated Content Artifacts

Status: review

## Story
As a citizen, I want to see recent civic updates on the homepage, so that I can quickly understand current activity.

## Acceptance Criteria
1. The homepage loads generated article summaries and renders a recent updates section.
2. Each update shows title, topic, date, and summary.
3. UI components use typed loaders only and never parse raw Markdown.
4. Loading, empty, and error states are distinct and Macedonian.

## Tasks / Subtasks
- [x] Add at least one sample generated articles artifact for local/build rendering (AC: 1)
- [x] Create a Civic Update Card feature component (AC: 2)
- [x] Integrate `loadArticles()` with loading, empty, and error states (AC: 1, 3, 4)
- [x] Add tests for article normalization and rendering states (AC: 1-4)

## Dev Notes
- Extend `src/content/queries/loadArticles.ts`; do not bypass the typed boundary.
- Invalid artifacts must throw; the UI must render a readable error state.
- Preserve Macedonian dates and metadata labels.

### References
- [Epic 1 / Story 1.3](_bmad-output/planning-artifacts/epics.md)
- [Content architecture](_bmad-output/planning-artifacts/architecture.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List

