# Story 3.1: Generate the Search Index from Published Content Artifacts

Status: review

## Story
As a developer, I want a build-time search index generated from public content, so that citizens can search without a backend.

## Acceptance Criteria
1. A client-consumable search index is generated from published article and topic artifacts.
2. Indexed fields include title, summary, topic, and stable destination metadata.
3. The index uses normalized JSON and a stable generated location.
4. Search requires no runtime backend service.

## Tasks / Subtasks
- [x] Add build-time search index generation (AC: 1-3)
- [x] Include published articles and topics aligned with Macedonian content (AC: 1, 2)
- [x] Add typed search index loader (AC: 3, 4)
- [x] Add tests for indexing, field normalization, and excluded drafts (AC: 1-4)

## Dev Notes
- Derive the index from `generated/`; do not read source Markdown in the browser.
- Keep output deterministic and stable.
- Preserve same-origin static asset loading.

### References
- [Epic 3 / Story 3.1](_bmad-output/planning-artifacts/epics.md)
- [Static search architecture](_bmad-output/planning-artifacts/architecture.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
