# Story 1.2: Build the Homepage Shell and Primary Navigation

Status: review

## Story
As a citizen, I want a clear homepage and simple primary navigation, so that I can understand what the platform is and where to go next within seconds.

## Acceptance Criteria
1. The homepage presents a Macedonian civic-progress overview with entry points to recent updates, topics, search, and progress summaries.
2. Primary navigation uses plain-language labels and works on mobile, tablet, and desktop.
3. The page includes landmarks, heading hierarchy, keyboard navigation, and visible focus states.
4. No critical meaning depends on color alone.

## Tasks / Subtasks
- [x] Replace the foundation route with a semantic homepage shell (AC: 1, 3)
- [x] Add primary navigation links for overview, topics, search, and progress (AC: 1, 2)
- [x] Implement responsive layout and visible focus styles (AC: 2, 3)
- [x] Add build-level validation for the homepage structure (AC: 1-4)

## Dev Notes
- Use existing React Router and feature-oriented structure.
- Keep Macedonian public copy and avoid placeholder/disabled navigation.
- Reuse `src/app/layouts/RootLayout.tsx` and `src/app/styles/*.css`.
- Do not add a backend or content CMS.

### References
- [Epic 1 / Story 1.2](_bmad-output/planning-artifacts/epics.md)
- [UX experience and navigation requirements](_bmad-output/planning-artifacts/ux-design-specification.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List

