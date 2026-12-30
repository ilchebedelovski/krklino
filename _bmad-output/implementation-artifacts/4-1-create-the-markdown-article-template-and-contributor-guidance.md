# Story 4.1: Create the Markdown Article Template and Contributor Guidance

Status: review

## Story
As a contributor, I want a Markdown template and clear guidance, so that I can create valid civic updates.

## Acceptance Criteria
1. A standard Markdown template exists with stable frontmatter fields.
2. Replaceable placeholder content is clear and Macedonian-first.
3. Guidance explains required fields, expectations, and common mistakes.
4. The workflow assumes GitHub web use rather than local setup.

## Tasks / Subtasks
- [x] Create article template with title, slug, summary, topic, publishedAt, status, featuredImage, and tags (AC: 1, 2)
- [x] Add plain-language contributor guidance (AC: 3, 4)
- [x] Ensure instructions support Macedonian authoring (AC: 2, 3)
- [x] Add template and guidance validation checks (AC: 1-4)

## Dev Notes
- Keep templates in `content/` and public guidance out of runtime UI as appropriate.
- Preserve architecture separation.
- Do not introduce a CMS or custom authoring app.

### References
- [Epic 4 / Story 4.1](_bmad-output/planning-artifacts/epics.md)
- [Content workflow requirements](_bmad-output/planning-artifacts/prd.md)

## Dev Agent Record
### Agent Model Used
### Debug Log References
### Completion Notes List
### File List
