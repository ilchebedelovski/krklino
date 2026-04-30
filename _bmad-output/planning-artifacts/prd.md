---
stepsCompleted:
  - step-01-init
  - step-02-discovery
  - step-02b-vision
  - step-02c-executive-summary
  - step-03-success
  - step-04-journeys
  - step-05-domain-skipped
  - step-06-innovation-skipped
inputDocuments: []
workflowType: 'prd'
briefCount: 0
researchCount: 0
brainstormingCount: 0
projectDocsCount: 0
documentCounts:
  briefCount: 0
  researchCount: 0
  brainstormingCount: 0
  projectDocsCount: 0
classification:
  projectType: web_app
  domain: general
  complexity: low
  projectContext: greenfield
---

# Документ за барања на производ - krklino

**Автор:** Ilche
**Датум:** 2026-04-18

## Executive Summary

This product is a lightweight web platform for publicly showing the progress of a small town through articles, structured data, and visual reporting. Its purpose is to make visible the real work happening behind the scenes across topics such as infrastructure, culture, sports, ecology, living environment, mountains, rivers, and other local issues, so citizens can see concrete initiatives, activity, and momentum rather than only final outcomes.

The platform is designed for a very small group of maintainers who are technical but not software developers. They should be able to create and update content through GitHub pull requests without installing the application locally or relying on complex editing tools. The system will be fully file-based inside the repository, with no database, no user-role system inside the app, and no paid backend services, making static hosting and low operating cost a core part of the solution.

In addition to public-facing content, the platform will support the preparation of formal requests to public institutions. Members will draft those requests in a structured format, submit them through the same review flow, and after approval a pipeline will generate a PDF artifact for download, printing, and manual submission. This replaces the current fragmented Google Docs process with reusable templates, version control, review discipline, and a repeatable output workflow.

### What Makes This Special

This product combines public transparency, editorial workflow, and formal document generation in one minimal architecture. Instead of using a traditional CMS with admin interfaces and a database, it uses GitHub as the mechanism for proposing, reviewing, approving, and tracking changes. That gives a small team a disciplined process without taking on operational complexity.

The differentiator is not just publishing content. The platform is intended to make invisible civic effort legible. Through tables, dashboards, pie charts, and similar visual summaries, citizens should be able to see how much work is underway, which topics are active, what has been submitted, what is in preparation, and where progress is happening. That directly addresses the current problem that a large share of the group’s work is usually unseen, which creates unfair public perception and misplaced blame.

The core insight is that the problem is both operational and reputational. Internally, the current process is fragmented across Google Docs and manual steps. Externally, citizens do not see the behind-the-scenes effort. By unifying content authoring, reusable request templates, PR-based review, PDF generation, and public visual proof of progress, the product becomes both easy to maintain and strong as a tool for public accountability.

## Project Classification

- Project Type: web_app
- Domain: general
- Complexity: low
- Project Context: greenfield

## Success Criteria

### User Success

The primary contributor success case in MVP is simple and narrow: a maintainer can create and submit a newspaper-style article about a local activity or improvement, such as a road renovation or similar civic development, using the GitHub-based workflow without local installation of the platform.

Contributors should be able to:
- add a new article using a consistent content structure
- submit the change through GitHub as a pull request
- participate in a lightweight review and approval flow
- see the approved content appear on the public site after merge and deployment

Citizens should be able to:
- quickly understand what work is being done in the town
- browse articles about concrete initiatives and improvements
- view supporting tables, dashboards, and charts that make progress visible
- see proof that work is happening even when outcomes are still in progress

### Business Success

Within the first three months after launch, the platform should prove that it is a better operating model than the current combination of manual communication and Google Docs.

The platform is successful if it:
- becomes the primary place where the team publishes public-facing updates
- reduces or eliminates the need to draft and manage public-facing content in Google Docs
- creates a clearer, more measurable record of the team’s work
- improves public visibility into the group’s effort and activity
- gives the team usable numbers that show output and progress improved after launch

### Technical Success

The product must remain lightweight, low-cost, and operationally simple.

Technical success requires:
- a fully file-based architecture stored in the repository
- no database
- no in-app user or role management system
- GitHub pull requests as the contribution and review mechanism
- static deployment with minimal hosting cost
- suitability for deployment to a GCP bucket or equivalent static hosting target
- public site content and interface presented in Macedonian
- maintainable content structures that non-developer contributors can use repeatedly

The PDF generation pipeline is not part of MVP and is explicitly deferred from the first release.

### Measurable Outcomes

The following outcomes should be measurable after launch:
- number of published articles per month
- number of active contributors submitting approved pull requests
- percentage reduction in Google Docs usage for public-facing content workflows
- number of public updates grouped by topic or category
- number of dashboard, table, or chart views that communicate work in progress
- time from draft submission to public publication
- visible baseline-versus-post-launch reporting that shows whether work is being tracked more clearly after the platform is introduced

## Product Scope

### MVP - Minimum Viable Product

The MVP includes:
- public website for citizens
- Macedonian-language public interface
- article publishing for one main article type, similar to local newspaper reporting
- GitHub-based content contribution and review flow
- file-based content storage inside the repository
- public transparency views through articles, tables, dashboards, pie charts, and similar lightweight visual reporting
- low-cost static deployment
- basic measurement of output and activity after release

### Growth Features (Post-MVP)

Post-MVP scope includes:
- automated PDF generation pipeline for formal requests to public institutions
- reusable templates for official request documents
- artifact download flow for generated PDFs
- expanded structured content types beyond the initial article model
- richer analytical reporting if needed

### Vision (Future)

The longer-term vision is a small but disciplined civic transparency platform that makes local effort visible, measurable, and publicly understandable. Over time it can become the single place where the group documents work, shows momentum through visual evidence, and prepares formal outward-facing requests using the same repository-driven workflow.

## User Journeys

### Journey 1: Volunteer Contributor - Standard Success Path

A volunteer notices a concrete local improvement, such as renovation of the main road leading to the football stadium, and wants to make sure citizens can see that work clearly and publicly. The volunteer is technical enough to use GitHub, but is not a developer and does not want to install the platform locally or work with code-heavy tools.

They open the repository through the GitHub interface, start from the existing article structure, and prepare a new newspaper-style article using the standard format. They fill in the required content, add any supporting structured data if needed, and open a pull request for review.

The critical moment in this journey is not writing the text itself, but realizing that contribution is manageable without local setup. The product delivers value when the volunteer can follow a repeatable content workflow, submit the PR cleanly, and trust that the article will become public once approved.

The journey resolves successfully when the pull request is approved and merged, the deployment runs, and the article appears on the public site as part of the visible record of town progress.

### Journey 2: Volunteer Contributor - Edge Case and Recovery Path

A volunteer prepares an article, but the submission contains a problem: the data is incomplete, the article uses the wrong structure, or required fields are missing. In the current world, this kind of issue can create confusion, manual back-and-forth, and inconsistent output.

In the platform workflow, the volunteer opens the pull request and receives review feedback identifying what is wrong. The feedback may point to missing content, bad data, incorrect formatting, or mismatched article structure. The volunteer then updates the same PR and resubmits it for review.

The emotional turning point in this journey is whether correction feels manageable rather than discouraging. The platform succeeds when the contributor can understand what needs fixing, revise the content without starting over, and move the article back into the normal review path.

The journey resolves when the corrected PR is accepted and the contributor learns that the workflow supports quality control without making participation too difficult.

### Journey 3: Admin Reviewer - Review, Approval, and Publication Control

The admin reviewer is responsible for making sure the platform stays credible, accurate, and publicly useful. When a pull request is opened, the admin reviews it using a normal GitHub PR review process: reading the content, checking whether the article is accurate and appropriately structured, requesting changes if needed, and approving only when it is ready for publication.

This journey matters because the product does not have an in-app moderation layer. GitHub review is the governance model. The admin needs confidence that normal PR review is enough to control quality, consistency, and publication.

The critical value moment is when the admin can manage the full publishing workflow using familiar GitHub review mechanics instead of a separate CMS workflow. After approval and merge, the admin expects the deployment to publish the content to the site without extra manual handling.

This journey resolves when the content is live, the public view is updated correctly, and the admin retains clear editorial control over what becomes visible to citizens.

### Journey 4: Citizen Visitor - Discovering Evidence of Real Work

A citizen visits the site because they want to understand what is actually being done in the town. They may arrive skeptical, with the impression that little progress is happening, or they may simply want a clearer overview than word of mouth provides.

They browse recent articles, move between topics, and look at tables, dashboards, charts, or similar visual summaries to understand activity, progress, and focus areas. They may also use search to find a topic, initiative, or area that matters personally to them.

The product delivers value when the citizen can quickly move from vague perception to concrete understanding. Instead of guessing whether the group is active, they can see visible proof of work, progress by topic, and ongoing effort even when the final result is not yet complete.

The journey resolves when the citizen leaves with a clearer, evidence-based picture of what has been done, what is underway, and why the group’s work matters.

### Journey Requirements Summary

These journeys reveal the need for the following capabilities:
- a single repeatable article content type for MVP
- contributor-friendly authoring that works through GitHub without local installation
- required content structure and validation guidance so contributors can recover from errors
- standard PR review workflow for editorial approval and change requests
- automatic publish-on-merge behavior tied to static deployment
- public article browsing by topic or category
- public visual reporting through tables, dashboards, and charts
- public search capability for finding relevant content
- lightweight operational visibility for the admin to confirm that approved content was deployed correctly