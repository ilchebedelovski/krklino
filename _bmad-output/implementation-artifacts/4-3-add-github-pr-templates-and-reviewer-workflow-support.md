# Story 4.3: Add GitHub PR Templates and Reviewer Workflow Support

Status: review

## Story
As an admin reviewer, I want consistent PR structure, so content updates arrive with reliable review metadata.

## Acceptance Criteria
1. A pull request template guides contributors through the expected information and checklist.
2. Repository guidance supports request-changes, approval, and merge decisions.
3. The workflow remains GitHub-centered without an admin interface.
4. The governance model fits existing CI and branch protection expectations.

## Tasks / Subtasks
- [x] Add a GitHub pull request template (AC: 1)
- [x] Add reviewer checklist and approval guidance (AC: 2)
- [x] Document request-changes and merge behavior (AC: 2, 4)
- [x] Validate links and workflow instructions (AC: 1-4)

## Dev Notes
- Keep changes in `.github/`.
- Do not introduce application authentication or role management.
- Align guidance with CI validation outcomes.

### References
- [Epic 4 / Story 4.3](_bmad-output/planning-artifacts/epics.md)
- [GitHub governance requirements](_bmad-output/planning-artifacts/prd.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
