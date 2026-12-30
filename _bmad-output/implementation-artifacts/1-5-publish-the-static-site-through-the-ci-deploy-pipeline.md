# Story 1.5: Publish the Static Site Through the CI/Deploy Pipeline

Status: review

## Story
As an admin reviewer, I want approved changes to publish automatically after merge, so the public record remains reliable.

## Acceptance Criteria
1. CI builds the frontend and generated artifacts into deployable static assets.
2. Deploy only occurs for valid merged changes.
3. The pipeline is compatible with GCP static hosting/CDN and provides a success confirmation.
4. Invalid content or broken artifacts fail before deployment.

## Tasks / Subtasks
- [x] Add a CI workflow that validates and builds the static bundle (AC: 1, 4)
- [x] Configure merge-only production deployment behavior (AC: 2)
- [x] Upload or document GCP-compatible static artifact deployment (AC: 1, 3)
- [x] Add pipeline confirmation and failure reporting (AC: 3, 4)

## Dev Notes
- Repository already uses static Vite output in `dist`.
- Do not add secrets or environment-specific values to source.
- Keep deployment provider-specific configuration isolated and documented.

### References
- [Epic 1 / Story 1.5](_bmad-output/planning-artifacts/epics.md)
- [Static deployment architecture](_bmad-output/planning-artifacts/architecture.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
