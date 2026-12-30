# Story 4.2: Add CI Validation for Content Structure and Submission Quality

Status: review

## Story
As an admin reviewer, I want invalid content submissions to fail in CI, so review focuses on editorial quality.

## Acceptance Criteria
1. CI validates frontmatter, required fields, slug uniqueness, schema validity, and asset references.
2. Validation failures identify the exact field or content issue.
3. Feedback is understandable enough for non-technical contributors.
4. Placeholder or malformed content cannot produce published artifacts.

## Tasks / Subtasks
- [x] Implement content validation for required frontmatter and schema (AC: 1, 4)
- [x] Validate slug uniqueness and referenced assets (AC: 1)
- [x] Produce specific actionable CI diagnostics (AC: 2, 3)
- [x] Add validation tests for valid and invalid submissions (AC: 1-4)

## Dev Notes
- Keep validation deterministic and build-time.
- Use repository files only; no database or runtime service.
- Wire validation into CI and static build.

### References
- [Epic 4 / Story 4.2](_bmad-output/planning-artifacts/epics.md)
- [Architecture validation requirements](_bmad-output/planning-artifacts/architecture.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
