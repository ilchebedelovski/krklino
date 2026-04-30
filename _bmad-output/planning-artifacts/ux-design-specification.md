---
stepsCompleted:
  - 1
  - 2
  - 3
  - 4
inputDocuments:
  - /Users/ilchebedelovski/Development/projects/github.com/ilchebedelovski/krklino/_bmad-output/planning-artifacts/prd.md
---

# UX Design Specification krklino

**Author:** Ilche
**Date:** 2026-04-30

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

### Project Vision

krklino is a civic transparency platform designed to make ongoing local work visible, understandable, and credible to the public. Instead of relying on a traditional CMS or fragmented Google Docs workflows, it uses a lightweight, repository-based publishing model where contributors propose updates through GitHub and approved content is published to a public-facing website. From a UX perspective, the product must make two things feel true at once: contributing content should feel manageable for non-developer maintainers, and consuming that content should feel clear, trustworthy, and useful for citizens.

### Target Users

The primary internal users are volunteer contributors and admin reviewers. Contributors are technical enough to work in GitHub, but they are not developers and should not need local setup, complex tooling, or code-heavy workflows. They need a clear, repeatable structure for preparing articles, recovering from mistakes, and understanding what is required for approval. Admin reviewers need confidence that GitHub PR review gives them enough editorial control to maintain credibility, consistency, and publication quality.

The primary external users are citizens visiting the public site. They want fast, evidence-based understanding of what work is being done in the town, what is in progress, and where momentum exists. They are not looking for system complexity; they need clear navigation, understandable topic grouping, useful search, readable articles, and visual summaries that help them quickly interpret progress.

### Key Design Challenges

One key challenge is designing for two very different user contexts without building two separate products: contributor workflows happen inside GitHub, while citizen experience happens on the public site. The UX specification must be explicit about where the product experience begins and ends, especially since part of the workflow depends on GitHub rather than a custom in-app interface.

A second challenge is making invisible civic effort legible. Articles alone may not be enough; the information architecture and visual reporting need to help citizens understand activity, progress, and work-in-progress at a glance without feeling abstract or bureaucratic.

A third challenge is maintaining simplicity. The product must stay lightweight and low-cost, so the UX cannot depend on heavy interactive systems, complex personalization, or operationally expensive features. Search, categorization, publishing clarity, and visual reporting all need to feel useful within a static, file-based model.

### Design Opportunities

A strong design opportunity is to create a public experience that feels civic, credible, and transparent rather than generic. If the site clearly shows what is happening, by topic and over time, it can improve public trust and understanding in a way that ordinary article feeds cannot.

Another opportunity is to reduce contributor friction through highly structured content patterns. Even without building a custom CMS, the UX can make contribution feel approachable by defining clear article anatomy, predictable feedback loops, and obvious publishing expectations.

A third opportunity is to use lightweight visual reporting as a differentiator. Tables, charts, and progress summaries can turn scattered civic updates into a more legible public narrative, helping the platform communicate momentum and accountability rather than just storing content.

## Core User Experience

### Defining Experience

The core experience of krklino is helping citizens quickly move from uncertainty or skepticism to clear understanding through visible, structured proof of civic work. The product should make it easy for a visitor to arrive, scan recent activity, browse by topic, and understand what is happening, what is in progress, and why it matters.

A secondary but essential experience is enabling contributors and reviewers to maintain the public record through a GitHub-based workflow without needing local setup or developer-level tooling. While this is not a traditional in-app authoring UX, the design must still account for contributor clarity, repeatable structure, and quality control.

### Platform Strategy

krklino should be treated as a web-first product, with the public experience optimized for both desktop and mobile browsers. Citizen visitors are likely to access the site from phones as well as desktop devices, so browsing, search, article readability, and visual summaries should all work well in a responsive web format.

The contributor and reviewer workflow is also web-based, but it primarily happens inside GitHub using mouse/keyboard workflows. The product itself does not need offline behavior based on the current PRD. Because the solution is intended to remain lightweight and static, platform strategy should favor simple, fast, reliable web interactions over complex application-style behavior.

### Effortless Interactions

The most effortless interaction should be understanding "what's happening right now" within seconds of landing on the site. Visitors should not have to decode the structure of the platform before finding evidence of real activity.

Browsing by topic or category should feel obvious and low-friction. Search should be fast and predictable. Articles should be easy to scan, with strong structure and clear visual hierarchy. Visual reporting elements such as tables and charts should clarify progress immediately rather than requiring interpretation effort.

For contributors, the most effortless interaction is knowing how to create a valid update without guesswork. The expected structure, required fields, and review expectations should be clear enough that contributors can succeed and recover from mistakes without feeling blocked.

### Critical Success Moments

One critical success moment is when a citizen lands on the site and quickly sees concrete proof that work is happening. If the product fails to create that immediate sense of clarity and credibility, it fails its main public purpose.

A second critical success moment is when a contributor successfully prepares and submits an article through the GitHub workflow without needing local setup or outside help. That is the point where the operating model proves itself.

A third critical success moment is publication confidence: when a reviewer approves content, it is published correctly, and the public-facing result reflects the intended message with no ambiguity.

### Experience Principles

The UX for krklino should follow five core principles:

- Clarity before richness: users should understand activity and progress quickly, before encountering deeper detail.
- Evidence over rhetoric: the interface should show concrete proof of work through structured content and visual summaries.
- Low-friction contribution: contributors should be able to create and refine updates with minimal confusion.
- Lightweight by design: every interaction should respect the product's static, file-based, low-complexity operating model.
- Public trust through coherence: navigation, content structure, language, and visual presentation should all reinforce credibility and transparency.

## Desired Emotional Response

### Primary Emotional Goals

The primary emotional goal for krklino is trust through clarity. Citizens should feel that the platform gives them a credible, understandable, and evidence-based picture of what is happening in the town. The experience should reduce skepticism and ambiguity by making civic work visible in a calm, structured, and honest way.

A second emotional goal is confidence for contributors and reviewers. Contributors should feel that participating is manageable and that they understand what is expected of them. Reviewers should feel editorial control and reliability rather than operational stress or uncertainty.

A third emotional goal is constructive civic momentum. The platform should create the feeling that meaningful work is happening, progress is visible, and local effort is real and organized rather than chaotic or invisible.

### Emotional Journey Mapping

When citizens first discover the product, they should feel oriented and curious rather than overwhelmed. The first impression should communicate seriousness, relevance, and legitimacy.

During the core browsing experience, citizens should feel informed, reassured, and increasingly confident that the content reflects real activity. As they move through articles, topics, and visual summaries, the emotional shift should be from vague uncertainty to grounded understanding.

After reading or exploring, citizens should feel that they now "see the bigger picture." The product should leave them with a stronger sense of trust, awareness, and public accountability.

For contributors, the emotional journey should begin with clarity rather than hesitation. During content preparation and review, they should feel supported and capable. After submission or approval, they should feel accomplishment and confidence that their work contributes to a credible public record.

If something goes wrong, such as a content issue or review correction, the experience should preserve calm and recoverability. Users should feel guided toward correction, not punished or embarrassed.

When returning to the product, users should feel familiarity, trust, and continuity. The platform should feel like a dependable civic record rather than a noisy or inconsistent publishing tool.

### Micro-Emotions

The most important micro-emotions for krklino are confidence, trust, reassurance, accomplishment, and civic connection.

Confidence is critical for contributors who need to know they can create valid updates without guesswork. Trust is critical for citizens, who may arrive skeptical and need evidence instead of claims. Reassurance matters for both groups: contributors need to feel that the process is manageable, and citizens need to feel that the information is dependable.

Accomplishment is important after successful contribution, review, or understanding. Civic connection is also meaningful: the product should help users feel connected to visible local progress rather than isolated from it.

The product should actively avoid confusion, skepticism caused by weak presentation, bureaucratic heaviness, and contributor anxiety about doing something wrong.

### Design Implications

If we want users to feel trust, the UX should emphasize consistency, transparent structure, readable language, and clear evidence. Articles, categories, and visual reporting should feel coherent and well-organized, not improvised.

If we want users to feel confidence, contributor-facing structures must be predictable. Required content patterns, review expectations, and correction paths should be obvious and low-friction.

If we want users to feel reassurance, the public interface should avoid visual clutter and over-complexity. Navigation, search, and reporting views should guide users smoothly toward understanding.

If we want users to feel civic momentum, the experience should make activity visible through recency, categorization, and progress-oriented summaries. Users should be able to perceive movement and effort, not just static content.

### Emotional Design Principles

The emotional design of krklino should follow these principles:

- Credibility over hype: the interface should build belief through substance, not promotional tone.
- Calm clarity: users should feel oriented and informed, never visually or cognitively overloaded.
- Confidence through structure: contribution and browsing should both feel guided and predictable.
- Progress should feel visible: the product should communicate momentum and effort, not just archival content.
- Recovery without shame: when users make mistakes or encounter issues, the experience should support correction without creating anxiety.