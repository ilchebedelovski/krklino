# Story 4.4: Support Contributor Correction and Resubmission Flow

Status: review

## Story
As a contributor, I want clear correction guidance and same-PR resubmission, so I can recover without restarting.

## Acceptance Criteria
1. CI and reviewer feedback direct contributors to specific fixes.
2. Correction stays in the existing pull request.
3. Guidance uses calm, actionable, non-shaming language.
4. Contributors can reuse templates and validation expectations.

## Tasks / Subtasks
- [x] Improve validation diagnostics for correction guidance (AC: 1, 3)
- [x] Document same-PR correction and resubmission behavior (AC: 2)
- [x] Add contributor-facing recovery language (AC: 3, 4)
- [x] Add tests or checks for diagnostic/actionability expectations (AC: 1-4)

## Dev Notes
- Do not build custom correction UI.
- Reuse the existing template and PR workflow.
- Keep reviewer feedback and CI feedback actionable.

### References
- [Epic 4 / Story 4.4](_bmad-output/planning-artifacts/epics.md)
- [Contributor UX requirements](_bmad-output/planning-artifacts/ux-design-specification.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
