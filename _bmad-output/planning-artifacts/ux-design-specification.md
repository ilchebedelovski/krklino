---
stepsCompleted:
  - 1
  - 2
  - 3
  - 4
  - 5
  - 6
  - 7
  - 8
  - 9
  - 10
  - 11
  - 12
  - 13
  - 14
lastStep: 14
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

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

The strongest inspiration sources for krklino are Data.gov, OKFN, and Frictionless Data. These examples are aligned not just because they operate in the open-data ecosystem, but because they communicate trust, clarity, and public usefulness through restrained and well-structured UX.

Data.gov is especially strong as a model for information hierarchy and public-service clarity. Its homepage quickly establishes purpose, offers immediate search and navigation paths, and makes structured exploration feel central rather than secondary. It works well as a reference for discoverability, dataset-oriented organization, and the clear presentation of public resources. For krklino, the transferable lesson is that users should immediately understand what the platform contains, what they can do next, and how content is organized.

OKFN is a strong reference for tone, openness, and ecosystem storytelling. It presents a lot of information, but still maintains a sense of legitimacy and coherence through modular layout, clear calls to action, and visible connections between tools, network, library, and movement. For krklino, the important lesson is how an open civic platform can feel both institutional and human. It shows that "open" does not have to look cold or bureaucratic if the structure is consistent and the content blocks are easy to scan.

Frictionless Data is a strong reference for simplicity, technical clarity, and approachable open-data aesthetics. It uses a light background, clean spacing, clear typography, and modular sections to make a potentially technical subject feel understandable. Its strength is not density, but progressive explanation. For krklino, this is especially relevant because the product must remain easy to use even for older or less technical visitors. The lesson here is that structured information can still feel calm, modern, and welcoming.

Across all three references, a common success pattern emerges: light visual presentation, highly readable typography, modular content sections, predictable navigation, and visible information architecture. None of these products rely on heavy visual effects to create value. They create confidence through order.

### Transferable UX Patterns

Several UX patterns from these examples transfer well to krklino.

A strong first pattern is immediate orientation on the homepage. Data.gov and Frictionless both make it clear very quickly what the product is about and what users can do next. krklino should adopt that same clarity by making recent activity, topic browsing, and search immediately visible rather than forcing users to infer the structure.

A second useful pattern is modular content grouping. OKFN and Frictionless both organize information into visually distinct sections that are easy to scan. krklino should use this pattern for topics, recent updates, article groups, and visual summaries so that users, including older visitors, can find what they need without cognitive overload.

A third pattern is restrained, trustworthy visual design. All three references rely on light backgrounds, readable typography, and strong spacing rather than decorative complexity. This fits krklino well and supports the emotional goal of trust through clarity.

A fourth transferable pattern is structured navigation with clear entry points. Data.gov does this through search and categorized links, while OKFN does it through program and tool pathways. krklino should similarly provide obvious top-level navigation for articles, topics, search, and public progress views.

A fifth pattern is responsive simplicity. These products are designed around content blocks, readable layouts, and straightforward hierarchy that can collapse well on smaller screens. For krklino, mobile responsiveness should not be treated as a later adaptation but as a core organizing principle from the beginning.

### Anti-Patterns to Avoid

krklino should avoid overly dense landing pages that look like administrative archives rather than usable public products. Open-data platforms can easily become intimidating if they expose too much structure too early without guiding the user.

It should also avoid navigation that assumes technical literacy. Since one of the goals is to support older users and broader public audiences, categories, labels, and calls to action must remain plain-language and obvious.

Another anti-pattern to avoid is visual clutter disguised as transparency. Too many charts, filters, or competing content blocks can reduce trust rather than increase it. Visual reporting should clarify progress, not make the site feel analytical at the expense of readability.

A further anti-pattern is typography that feels generic, cramped, or overly technical. The visual language should feel public, open, and readable rather than developer-centric, even if the product is grounded in the open-source and open-data ecosystem.

Finally, krklino should avoid treating mobile as a compressed desktop layout. On smaller screens, the priority should be fast orientation, readable articles, obvious topic access, and clear search rather than preserving every desktop content block.

### Design Inspiration Strategy

krklino should adopt the structural clarity of Data.gov, the open civic tone of OKFN, and the calm simplicity of Frictionless Data.

What to adopt directly:
- Light backgrounds and restrained visual styling that support trust and readability.
- Clear information hierarchy with obvious search and topic entry points.
- Modular section-based layout that makes content easy to scan.
- Responsive content blocks that work well on mobile and desktop.
- Typography that feels modern, public, and readable rather than ornamental or corporate-heavy.

What to adapt:
- Data portal structure should be adapted from datasets to civic progress content, articles, and visual reporting.
- Institutional credibility should be preserved, but with a more local and community-centered tone.
- Open-data aesthetics should be simplified further so older users can navigate with minimal effort.
- Search and category browsing should reflect local topics and public concerns rather than technical metadata models.

What to avoid:
- Heavy visual complexity.
- Technical jargon in public navigation.
- Overcrowded dashboards.
- Dense or bureaucratic page layouts.
- Any pattern that makes the product feel like an internal admin tool instead of a public-facing civic platform.

The resulting design direction for krklino should be a light, clean, open-data-inspired public web experience that feels credible, calm, and easy to use. It should communicate structure without stiffness, and transparency without visual overload.

## Design System Foundation

### 1.1 Design System Choice

krklino should use a themeable design system foundation rather than a fully custom system or a rigid off-the-shelf visual system. The recommended approach is a lightweight, themeable component foundation that supports responsive layout, accessibility, and consistent UI patterns while allowing the product to establish a distinct open-data-inspired civic identity.

A good implementation direction would be a themeable component system such as MUI, Chakra UI, or a Tailwind-based design system layer, depending on the final frontend stack. The important strategic choice is not the brand name of the library, but the category: a flexible system with strong defaults and enough freedom to create a calm, readable, public-facing visual language.

### Rationale for Selection

A themeable system is the best fit for krklino because it balances speed, consistency, accessibility, and visual control.

The product does not need the cost or complexity of a fully custom design system at this stage. It is a greenfield, low-complexity web product with a small team and a strong need for fast, maintainable delivery.

At the same time, krklino should not feel like a generic enterprise dashboard or internal admin tool. The visual direction needs to reflect openness, public trust, readability, and calm structure. A themeable system allows the product to inherit proven interaction and accessibility foundations while customizing typography, spacing, color, density, and component presentation to fit the open-data civic style.

This approach also fits the user profile. Since the product must work well for older users and mobile visitors, strong responsive behavior and accessible default components are more valuable than visual novelty.

### Implementation Approach

The implementation approach should use a small, disciplined component foundation rather than a large and visually opinionated UI layer. The chosen system should provide essential primitives for layout, navigation, typography, forms, cards, search inputs, tables, and responsive structure.

From there, krklino should define a small set of reusable application-level components tailored to the product’s needs, such as topic sections, article cards, progress summary blocks, chart containers, and public information banners.

The design system should prioritize:
- responsive layout behavior from the start
- accessible typography and color contrast
- clear spacing and density rules
- reusable navigation and content modules
- consistency between article browsing, topic views, search, and visual reporting

The system should remain intentionally lightweight so it supports a static, low-complexity product rather than encouraging unnecessary interaction complexity.

### Customization Strategy

Customization should focus on creating a civic open-data visual language on top of a stable component base.

The visual system should use:
- a white or very light background as the default canvas
- clean, highly readable typography suited to public information products
- restrained color usage with emphasis on clarity rather than decoration
- generous spacing and clear section boundaries
- simple, obvious navigation labels
- components that feel calm, modern, and trustworthy rather than corporate-heavy or developer-centric

Customization should be strongest in:
- typography selection and hierarchy
- color tokens
- card and section styling
- navigation patterns
- data display components such as tables, charts, and topic summaries

Customization should be minimal in:
- complex animation systems
- ornamental UI effects
- unnecessary component variants
- dense dashboard styling

The goal is a system that feels recognizably tailored to krklino while still being fast to build, easy to maintain, and dependable across desktop and mobile.

## 2. Core User Experience

### 2.1 Defining Experience

The defining experience of krklino is helping a citizen quickly understand what is happening in the town through structured, credible, easy-to-browse evidence of work. The product should make it possible to arrive on the site, see recent and relevant progress immediately, and move naturally into deeper detail through topics, articles, and visual summaries.

If this experience is successful, the product will feel different from both a generic news site and a bureaucratic open-data archive. It will feel like a clear civic progress window: understandable at a glance, structured enough to explore, and credible enough to trust.

A secondary defining experience exists for contributors and reviewers: preparing, reviewing, and publishing a valid update without confusion. That experience matters operationally, but the primary public-facing defining interaction is rapid orientation into visible civic activity.

### 2.2 User Mental Model

Citizens are likely to approach krklino with a mental model somewhere between a local news site, a public information portal, and a progress dashboard. They are not coming to learn a new interaction system. They expect to quickly see what is new, what categories exist, and where to click next.

Their likely expectation is: "Show me what has been done, what is happening now, and what matters to me." If the interface becomes too technical, too data-heavy, or too archive-like, they may lose trust or give up. Many users will also expect topic-based navigation that matches everyday civic concerns rather than abstract administrative structures.

Contributors bring a different mental model. They likely think in terms of "I need to prepare an update correctly and get it approved." They do not expect a complex publishing system, but they do need predictability, structure, and a clear sense of what counts as a valid contribution.

Current alternatives such as fragmented Google Docs, informal communication, or scattered updates probably feel inconsistent, manual, and hard to interpret. krklino should replace that with a clearer, more trustworthy flow.

### 2.3 Success Criteria

The core experience succeeds when a first-time visitor can understand the site's purpose within seconds and find meaningful evidence of civic activity without needing explanation.

Users should feel successful when:
- they can quickly identify what is new or active
- they can browse by topic without confusion
- they can read an article and understand why it matters
- they can interpret visual summaries without extra explanation
- they leave with a clearer sense of progress than they had before arriving

The experience should also feel fast in a cognitive sense, not just technical performance. Users should not have to think hard about where to go next. Important feedback includes clear page titles, obvious topic cues, visible recency, understandable navigation states, and clean visual hierarchy.

For contributors, success means being able to prepare a valid update, receive review feedback clearly, correct mistakes, and submit again without feeling blocked or embarrassed.

### 2.4 Novel UX Patterns

krklino should primarily use established UX patterns rather than inventing new interaction models. Its strength should come from combining familiar patterns well: structured homepage sections, topic/category browsing, search, article detail views, and clear visual summaries.

The product does not need novel interaction design in the sense of teaching users new gestures or workflows. Instead, it should combine familiar civic-information, publishing, and open-data patterns into a more coherent and more approachable experience.

Its unique twist is not a new control pattern but a new combination of familiar elements:
- local civic storytelling
- structured public evidence
- lightweight progress visualization
- open-data-inspired clarity
- contributor workflow discipline through GitHub

That means the design should innovate through composition, tone, and clarity rather than through unconventional interaction mechanics.

### 2.5 Experience Mechanics

**1. Initiation:**
The user begins from a homepage or landing page that immediately shows what the platform is about. The first invitations should be obvious: view recent updates, browse by topic, search for a concern, or inspect public progress summaries.

**2. Interaction:**
The user explores through simple navigation choices such as topic links, article cards, search input, or visual summary sections. They move from overview to detail using familiar web patterns, not complex controls. Content should be chunked into readable, scannable modules.

**3. Feedback:**
The interface should constantly reassure users that they are in the right place. Topic labels, article metadata, visual section titles, search results structure, and consistent layouts should make progress through the product feel legible. If users make a wrong choice, recovery should be obvious and low-friction.

**4. Completion:**
The experience completes successfully when the user feels informed: they have seen relevant activity, understood what work is happening, and know where to go next if they want more depth. For contributors, completion means successfully preparing or publishing an update with confidence that it meets expectations.

The full mechanics should support a simple flow:
arrive -> orient quickly -> choose a topic or recent item -> understand evidence of work -> continue exploring or leave with a stronger understanding.

## Visual Design Foundation

### Color System

krklino should use a light, restrained, open-data-inspired color system built around clarity, trust, and readability. The primary visual canvas should be white or near-white, with soft neutral surfaces used to separate sections without creating visual heaviness.

The core palette should be structured as follows:
- Primary background: white or very light neutral
- Secondary surface: soft gray-blue or warm neutral for section separation
- Primary text: dark charcoal or ink tone for strong readability
- Secondary text: muted slate for metadata and supporting information
- Primary accent: restrained civic blue for links, emphasis, navigation states, and key actions
- Secondary accent: muted green for positive progress or completion signals
- Warning/error colors: accessible amber and red tones used sparingly and only semantically

The color system should avoid loud saturation, overly decorative gradients, or startup-style vibrancy. The goal is to create a visual language that feels public, open, credible, and calm.

A suitable semantic strategy would be:
- Primary: trust, structure, navigation
- Secondary: support, section differentiation
- Success: visible progress, completion, positive status
- Warning: incomplete or cautionary items
- Error: failed actions or invalid input
- Info: supporting public-information highlights

All color choices should meet strong contrast requirements, especially for body text, navigation, chart labeling, and mobile use outdoors or in lower-quality viewing conditions.

### Typography System

Typography should be optimized for public readability, not stylistic novelty. Since krklino includes article reading, topic scanning, and public information browsing, the typography system must support both longer reading and fast orientation.

The recommended direction is a clean, modern serif-free or low-personality humanist type system with strong legibility at a range of sizes. The type should feel open, civic, and calm rather than corporate-heavy or highly technical.

The system should use:
- A primary typeface for headings and body text that performs well on screens
- Strong hierarchy between headline, section title, card title, metadata, and body copy
- Generous line-height for article reading
- Clear distinction between navigational text and reading text
- Slightly larger default body sizes than typical startup interfaces to improve accessibility, especially for older users

A practical hierarchy should include:
- H1 for page-defining headlines
- H2 for major sections
- H3 for content grouping and modules
- Body large for introductions and summaries
- Body standard for article and informational text
- Small/meta text for dates, tags, and supporting labels

Typography should feel highly readable on mobile without becoming cramped. Text density should stay moderate, with enough breathing room to reduce fatigue in article reading and scanning.

### Spacing & Layout Foundation

The layout should feel structured, spacious, and easy to scan. krklino should not feel like a dense data dashboard or a compressed news archive. Spacing should help users understand hierarchy before they read details.

The spacing system should use a consistent base unit, ideally an 8px rhythm, to create predictable spacing relationships across cards, sections, navigation, and content blocks.

The layout foundation should prioritize:
- generous whitespace between major sections
- clear separation between overview modules
- compact but readable article metadata blocks
- mobile-first stacking of content areas
- predictable card and container spacing
- obvious alignment and grouping for topic, article, and progress content

A responsive grid system should support both desktop and mobile clearly:
- On desktop: multi-column layouts for overview modules, topic groupings, and summaries
- On tablet: reduced but still structured multi-column content
- On mobile: strong single-column priority with optional secondary modules below primary content

Spacing should reinforce calm and trust. Users should never feel that content is crowded or visually noisy. Layout decisions should optimize "quick orientation first, deeper exploration second."

### Accessibility Considerations

Accessibility should be treated as a core part of the visual foundation, not a later compliance pass.

Key accessibility priorities include:
- strong text-to-background contrast across all primary reading surfaces
- readable default font sizes for body content and navigation
- large enough touch targets for mobile navigation and search
- clear focus states for keyboard and assistive navigation
- non-color-only meaning in charts, status indicators, and summaries
- careful handling of chart labels, legends, and data tables so information remains understandable
- section hierarchy that supports scanning for older users and users with cognitive load sensitivity

The visual system should specifically account for public-sector-style usage conditions: mixed device quality, mobile access, older users, and users who may not be highly digitally confident. The right visual foundation should make the platform feel easier to use, not merely attractive.

## Design Direction Decision

### Design Directions Explored

Multiple design directions were explored for krklino, ranging from public-service portal layouts to editorial, dashboard, topic-first, and mobile-first approaches. The explored options varied in information hierarchy, visual density, narrative emphasis, and the balance between articles, summaries, and structured progress reporting.

The strongest candidate emerged as the progress-oriented dashboard direction because it best supports the core UX goal: helping citizens quickly understand what is happening in the town through visible, structured evidence of work.

### Chosen Direction

The chosen direction for krklino is Direction 03: Progress Dashboard.

This direction places structured public progress at the center of the interface through a combination of metrics, topic summaries, progress blocks, and article-based evidence. It supports the product's open-data-inspired identity by making information legible, comparable, and trustworthy without becoming visually cold or bureaucratic.

Images should be used occasionally within this direction, but only where they strengthen evidence and public understanding. They should appear as supporting proof points inside the broader progress layout, such as a featured update image or a small image card attached to an article summary. The site should remain metrics-first and information-first rather than becoming image-led.

### Design Rationale

Direction 03 is the best fit because it aligns most closely with the product's purpose, emotional goals, and audience needs.

It supports fast orientation by showing visible activity quickly. It reinforces trust by foregrounding structured evidence rather than relying only on narrative storytelling. It also fits the open-data-inspired references the stakeholder prefers, especially where information hierarchy and public usefulness matter more than decorative visual treatment.

This direction is also well suited to older users and mobile responsiveness because it can present information in clear, modular blocks. Users can scan statistics, summaries, and updates without needing to decode a complex layout.

The decision to keep images occasional strengthens the concept rather than weakening it. It preserves the calm and credible analytical tone while still allowing selected stories to carry visual proof when useful. This avoids turning the site into either a generic news feed or an overly dense dashboard.

### Implementation Approach

Implementation should treat Direction 03 as a structured dashboard-led public homepage with supporting article and topic modules.

The homepage should prioritize:
- progress summaries
- active topics
- recent verified updates
- lightweight charts or metrics
- visible paths into topic-based exploration

Images should be introduced selectively:
- as a featured evidence card for especially important updates
- as occasional secondary cards within topic sections
- only when they add credibility or context to the reported progress

Image usage should remain limited and disciplined so the interface continues to feel like a public progress platform rather than a media-heavy content site.

The resulting implementation should preserve these principles:
- metrics and structured summaries lead
- articles support and explain
- images verify and enrich when needed
- the overall experience remains calm, readable, and civic in tone

## User Journey Flows

### Volunteer Contributor - Submit New Public Update

This journey covers the primary contributor success path: creating and submitting a valid civic update through the GitHub-based workflow without local setup.

The journey should feel structured, predictable, and low-friction. Contributors should always know what they need to prepare, where they are in the process, and what "ready for review" means.

```mermaid
flowchart TD
  A[Contributor opens repository in GitHub] --> B[Find article template or existing content structure]
  B --> C[Create new update using standard format]
  C --> D[Add required content fields and supporting details]
  D --> E{Content complete and valid?}
  E -- No --> F[Review guidance or template expectations]
  F --> C
  E -- Yes --> G[Open pull request]
  G --> H[PR enters review flow]
  H --> I{Reviewer requests changes?}
  I -- No --> J[PR approved and merged]
  J --> K[Deployment publishes update]
  K --> L[Contributor sees update in public record]
  I -- Yes --> M[Contributor receives review feedback]
  M --> N[Update content in same PR]
  N --> H
```

Success in this journey means:
- the contributor can find the right starting point quickly
- the required structure is clear before submission
- review status is understandable
- publication feels like a reliable, repeatable process

### Volunteer Contributor - Correct and Resubmit Update

This journey handles the recovery path when a contributor submits incomplete, invalid, or misstructured content. This is critical because the workflow must preserve confidence rather than create embarrassment or confusion.

The UX goal is recovery without shame. Errors should feel actionable, not punitive.

```mermaid
flowchart TD
  A[Contributor opens existing PR with feedback] --> B[Reads reviewer comments]
  B --> C[Understands what is missing or incorrect]
  C --> D{Needs clarification?}
  D -- Yes --> E[Review guidance, template, or examples]
  E --> F[Edit update content]
  D -- No --> F[Edit update content]
  F --> G[Revise required fields, structure, or data]
  G --> H[Push changes to same PR]
  H --> I[Reviewer re-checks updated submission]
  I --> J{Now valid?}
  J -- No --> B
  J -- Yes --> K[PR approved and merged]
  K --> L[Update published successfully]
```

Success in this journey means:
- contributors can clearly interpret feedback
- correction steps feel manageable
- the same PR remains the recovery container
- the contributor leaves more confident in the workflow, not less

### Citizen Visitor - Discover Evidence of Real Work

This is the primary public-facing journey and the most important trust-building flow in the product. A citizen arrives with uncertainty or skepticism and should quickly find structured evidence of progress.

The key UX requirement is fast orientation followed by deeper exploration without cognitive overload.

```mermaid
flowchart TD
  A[Citizen lands on homepage] --> B[Sees recent activity, topic entry points, and summaries]
  B --> C{What do they want next?}
  C -- Browse recent updates --> D[Open recent article or update list]
  C -- Explore by topic --> E[Open topic page]
  C -- Search specific issue --> F[Use search]
  D --> G[Read article and related evidence]
  E --> H[Scan topic summaries and linked updates]
  F --> I[Review filtered results]
  G --> J[Gain clearer understanding of visible work]
  H --> J
  I --> J
  J --> K{Continue exploring?}
  K -- Yes --> L[Open another article, topic, or summary]
  L --> J
  K -- No --> M[Leave with stronger trust and awareness]
```

Success in this journey means:
- the homepage explains itself quickly
- topic and article paths are obvious
- search is predictable
- summaries and visual reporting reduce ambiguity rather than add complexity
- the user leaves better informed than when they arrived

### Journey Patterns

Across these journeys, several reusable patterns should be standardized:

**Navigation Patterns**
- Overview-to-detail flow should be consistent across homepage, topic pages, and articles.
- Topic labels, recency indicators, and metadata should remain predictable across content types.

**Decision Patterns**
- Contributors should always know whether they are creating, revising, or submitting.
- Citizens should always have a clear next action: browse, search, or go deeper into a topic.

**Feedback Patterns**
- Review status, validation expectations, and recovery paths should be explicit for contributors.
- Visual hierarchy, section labels, and content grouping should continuously reassure citizens they are in the right place.

**Recovery Patterns**
- Errors or incomplete submissions should return contributors to a clear correction path.
- Empty or weak search/browse results should redirect citizens toward related topics or recent updates.

### Flow Optimization Principles

The flows for krklino should follow these optimization principles:

- Minimize time-to-understanding for citizens arriving on the homepage.
- Minimize guesswork for contributors creating or correcting submissions.
- Preserve calm, readable, low-friction navigation across desktop and mobile.
- Keep recovery paths explicit and non-punitive.
- Use structure and hierarchy to reduce cognitive load before adding richness.
- Ensure every major flow ends with a visible sense of success, not ambiguity.

## Component Strategy

### Design System Components

The themeable design system should supply the foundational UI layer for krklino. These components should be used wherever standard interaction patterns are sufficient, both to accelerate implementation and to preserve accessibility and consistency.

Core design-system components expected to cover the majority of needs include:
- page containers and responsive layout primitives
- typography primitives
- navigation elements such as top navigation, menus, tabs, breadcrumbs, and pagination
- buttons and links
- cards and surface containers
- form controls such as inputs, textareas, selects, checkboxes, radios, and validation states
- search input and filter controls
- badges, chips, tags, and metadata labels
- alerts, notices, banners, and status messaging
- tables, accordions, dialogs, drawers, and disclosure patterns

These components should be themed to match the visual foundation already defined, but not re-invented unless a standard component fails to support a critical user need.

### Custom Components

The product still requires a focused set of custom components because its core experience is not a generic CRUD interface. The custom layer should be small, purposeful, and aligned to the chosen progress-dashboard direction.

### Progress Summary Card

**Purpose:** Present a concise snapshot of activity or progress in a topic or initiative area.

**Usage:** Used on the homepage, topic pages, and possibly summary sections to show visible movement at a glance.

**Anatomy:** Title, short summary, status/progress marker, optional metric, optional topic label, optional related link.

**States:** Default, hover/focus, loading, empty/no-data, error/unavailable-data.

**Variants:** Compact summary card, featured summary card, mobile-stacked version.

**Accessibility:** Clear heading structure, semantic grouping, non-color-only status communication, keyboard focus support for linked versions.

**Content Guidelines:** Keep summaries short, factual, and evidence-oriented. Avoid vague promotional language.

**Interaction Behavior:** Clicking should open deeper detail such as a topic page, update list, or linked article.

### Topic Navigation Block

**Purpose:** Help users browse the site through familiar civic categories rather than abstract structures.

**Usage:** Homepage, dedicated topic index, sidebar or section navigation.

**Anatomy:** Topic label, short descriptor, optional count, optional icon or visual marker.

**States:** Default, hover, active/current topic, selected, empty.

**Variants:** Grid layout, horizontal navigation row, mobile accordion/list version.

**Accessibility:** Large click/tap area, clear active state, keyboard navigation, readable topic names.

**Content Guidelines:** Use plain-language topic labels that match user expectations.

**Interaction Behavior:** Opens the relevant topic page or filtered view.

### Civic Update Card

**Purpose:** Represent an individual article or public update within the progress system.

**Usage:** Recent updates, topic feeds, search results, related updates, featured sections.

**Anatomy:** Title, topic, date, short summary, optional status, optional image, optional “why it matters” cue.

**States:** Default, hover/focus, featured, image-supported, no-image, loading.

**Variants:** Standard list card, featured card, compact search-result card, mobile-friendly single-column version.

**Accessibility:** Linked title, readable metadata order, image alt handling when image exists, clear focus treatment.

**Content Guidelines:** Titles should be specific and factual. Summaries should help users understand significance quickly.

**Interaction Behavior:** Opens the full article or update detail page.

### Evidence Snapshot Module

**Purpose:** Combine metrics, short explanation, and optional visual proof into a compact public-trust component.

**Usage:** Homepage, topic pages, progress overview sections.

**Anatomy:** Headline metric or signal, explanatory text, optional image or chart, topic/status label, supporting link.

**States:** Default, highlighted, loading, no-image, no-chart, empty.

**Variants:** Metric-first, chart-first, image-supported.

**Accessibility:** Metrics and visuals must have textual explanation; charts must not rely only on color.

**Content Guidelines:** Use this only where it strengthens understanding of visible progress.

**Interaction Behavior:** May link to supporting article or filtered update list.

### Search Results Group

**Purpose:** Present search outcomes in a way that remains understandable for less technical users.

**Usage:** Search page and filtered topic discovery flows.

**Anatomy:** Search term context, grouped results, result type indicator, highlighted relevance cues, empty-state guidance.

**States:** Default, filtered, no-results, partial-results, loading.

**Variants:** Mixed results, topic-prioritized results, article-prioritized results.

**Accessibility:** Clear headings, semantic list structure, keyboard-accessible filtering, readable highlighted terms.

**Content Guidelines:** Prefer clear grouping and plain language over complex filtering terminology.

**Interaction Behavior:** Allows users to continue searching, browse related topics, or move into specific updates.

### Contributor Guidance Panel

**Purpose:** Support contributors in understanding what a valid update requires and how to recover from errors.

**Usage:** Documentation or guidance surfaces connected to the GitHub workflow, templates, and review support.

**Anatomy:** Instruction heading, checklist, required fields, common mistakes, next-step guidance.

**States:** Default, warning, success-ready, corrective state.

**Variants:** Inline checklist, expandable helper, linked documentation card.

**Accessibility:** Clear checklist semantics, readable structure, keyboard-friendly disclosure behavior.

**Content Guidelines:** Use direct, plain guidance with examples where useful.

**Interaction Behavior:** Supports reading and checking expectations before submission or revision.

### Component Implementation Strategy

The implementation strategy should treat the design system as the base layer and krklino-specific components as a thin product layer built on top of it.

The process should be:
- use standard design-system components wherever they already solve the interaction need
- compose standard primitives into product-specific modules before creating entirely bespoke elements
- create custom components only where the product needs domain-specific structure, such as progress summaries, civic evidence modules, topic navigation, and public update presentation
- ensure every custom component inherits design tokens for spacing, color, typography, and interaction behavior from the underlying system
- validate all custom components against mobile responsiveness, readability, and accessibility requirements early

The component model should remain intentionally small. krklino benefits from a compact, predictable UI vocabulary, not a sprawling component catalog.

### Implementation Roadmap

**Phase 1 - Core Components**
- Topic Navigation Block
- Civic Update Card
- Progress Summary Card
- Search Results Group

These components directly support the primary public journey and should be built first.

**Phase 2 - Trust and Evidence Components**
- Evidence Snapshot Module
- Featured update/image-supported card variants
- Homepage metric and topic summary compositions

These strengthen the chosen design direction and help differentiate the product.

**Phase 3 - Contributor Support Components**
- Contributor Guidance Panel
- Review/recovery support patterns
- Documentation-linked helper components

These support the contributor journey and reduce friction in GitHub-based participation.

**Phase 4 - Enhancement Components**
- Additional chart wrappers
- Extended filtering modules
- Specialized topic-page compositions

These should only be built when the primary public and contributor flows are already solid.

The roadmap should prioritize components that improve public understanding first, then components that deepen evidence and contributor support.

## UX Consistency Patterns

### Button Hierarchy

krklino should use a simple, highly predictable button hierarchy with as few action styles as possible.

**Primary buttons** should be used only for the main action in a section or flow, such as exploring updates, opening a topic path, or submitting a contributor action where that is relevant. They should use the primary civic-blue accent and appear only once per decision cluster when possible.

**Secondary buttons** should support non-primary but still useful actions, such as viewing more details, returning to a list, or opening related content.

**Tertiary actions** should usually appear as text links or low-emphasis button styles. These should be used for optional exploration, not for the main user path.

**Destructive actions** should be visually distinct and used sparingly. In the public product, these should be rare. In contributor-facing documentation or workflow guidance, destructive or cautionary actions should be clearly separated from standard actions.

**Accessibility requirements:**
- Buttons must have strong contrast and clear focus states.
- Tap targets should be large enough for mobile and older users.
- Button labels should always be verb-led and specific.

**Mobile considerations:**
- Primary actions should stack cleanly.
- Avoid placing multiple equal-weight buttons side by side on smaller screens.

### Feedback Patterns

Feedback across krklino should feel calm, informative, and non-punitive.

**Success feedback** should confirm that an action or state is complete, but should remain restrained and factual rather than celebratory. Public trust is more important than excitement-heavy UI language.

**Error feedback** should be plain-language, specific, and corrective. It should explain what went wrong and what the user can do next. Contributors especially should never be left with vague or accusatory feedback.

**Warning feedback** should be used for incomplete states, missing information, or cautionary status signals. Warnings should never rely on color alone.

**Informational feedback** should support orientation, such as explaining what a chart means, what a topic includes, or how a filtered result set is being shown.

**Accessibility requirements:**
- All feedback must be understandable without relying only on color.
- Status regions should be structured semantically when appropriate.
- Messages should be readable and concise.

**Mobile considerations:**
- Feedback banners and inline messages should not dominate the viewport.
- Inline feedback is preferred when it helps preserve context.

### Form Patterns

Forms should be minimal, clearly grouped, and structured to reduce contributor hesitation.

For public-facing interaction, forms will likely be limited to search and possibly filtering. These should remain simple and immediately understandable.

For contributor support patterns and documentation-linked workflows, forms or structured inputs should follow these rules:
- group related fields clearly
- label every field explicitly
- indicate required fields consistently
- validate as close to the problem as possible
- provide corrective guidance in plain language

Validation should be supportive, not punitive. If a contributor is missing required structure, the interface or supporting pattern should tell them exactly what needs to be fixed.

**Accessibility requirements:**
- Labels must be persistent, not placeholder-only.
- Error states must be associated clearly with the relevant field.
- Keyboard flow and focus order must be logical.

**Mobile considerations:**
- Inputs should be full-width or nearly full-width.
- Validation messages should stay close to the field they affect.
- Avoid side-by-side field layouts unless they remain clearly readable.

### Navigation Patterns

Navigation should follow the same mental model everywhere: overview first, then deeper detail.

Top-level navigation should remain small and plain-language, likely centered around:
- recent updates
- topics
- search
- progress or summaries
- about/context if needed

Topic navigation should use stable labels and appear consistently across homepage, topic views, and linked article contexts.

Breadcrumbs or equivalent contextual navigation should be used when they reduce ambiguity, especially on deeper content pages.

Navigation must never feel like a technical data portal. The structure may be inspired by open-data systems, but the wording should remain civic and human.

**Accessibility requirements:**
- Current location should always be visible.
- Navigation should be keyboard accessible and screen-reader understandable.
- Hover-only navigation patterns should be avoided as primary mechanisms.

**Mobile considerations:**
- Mobile navigation should prioritize a few clear top-level actions.
- Topic browsing must remain easy to access without deep nesting.
- Search should remain visible or very easy to invoke.

### Additional Patterns

**Empty States**
Empty states should always help users recover, not just report absence. If no updates or no search results exist, the interface should suggest related topics, recent updates, or broader navigation paths.

**Loading States**
Loading states should preserve structure and reduce perceived instability. Use skeletons or reserved layout space instead of jarring content jumps.

**Search and Filtering**
Search should be simple, forgiving, and clearly scoped. Filters should use plain language and avoid technical taxonomy terms where possible. Result grouping should help users understand what kind of content they are seeing.

**Chart and Data Patterns**
Charts and data summaries should always include text labels, short explanations, and non-color-only meaning. A chart should never be the only way users understand a status.

**Image Usage**
Images should remain occasional and evidence-oriented. They should support credibility, not compete with the structured progress layout.

### Design System Integration

These patterns should be implemented using the chosen themeable design system wherever possible, with customization focused on behavior consistency rather than visual novelty.

The general rules are:
- use standard component behavior as the base
- customize labels, spacing, hierarchy, and emphasis to match krklino's civic tone
- keep interaction patterns predictable across article views, summaries, search, and topic pages
- ensure the same state always looks and behaves the same way across the product

### Custom Pattern Rules

- One clear primary action per section when possible.
- Errors must always include a next step.
- Topic and progress language must stay plain-language and civic, not technical.
- Search, summaries, and topic navigation should always help users continue, never dead-end.
- Any repeated pattern should behave identically across desktop and mobile unless constrained by screen size.

## Responsive Design & Accessibility

### Responsive Strategy

krklino should use a mobile-first responsive strategy, with the smallest screens treated as the primary constraint rather than as a later adaptation. The design should always preserve the core public-understanding flow: orient quickly, browse by topic, inspect updates, and understand visible progress.

**Desktop Strategy**
Desktop layouts should use the extra space to improve information hierarchy, not simply increase content density. Multi-column layouts are appropriate for:
- progress summaries alongside recent updates
- topic navigation alongside article or summary content
- supporting visual evidence modules beside primary reading content

Desktop should make comparison and overview easier, but it should not feel like a dense administrative dashboard. Extra width should create clarity and structure, not clutter.

**Tablet Strategy**
Tablet layouts should simplify desktop composition while preserving modular structure. Two-column layouts may still work for summaries, cards, and topic blocks, but interaction should assume touch-first behavior. Spacing and targets should remain generous enough for comfortable tapping.

**Mobile Strategy**
Mobile should prioritize:
- fast orientation
- recent updates or key topic paths near the top
- visible search access
- strong single-column reading and scanning
- simple, obvious navigation

The most important content on mobile is:
- what is happening now
- where to go next
- how to browse by topic
- how to understand progress at a glance

Mobile should not hide critical navigation or key public information behind unnecessary interaction layers.

### Breakpoint Strategy

krklino should use a straightforward, standard breakpoint strategy with a mobile-first implementation approach.

Recommended breakpoints:
- Mobile: 320px to 767px
- Tablet: 768px to 1023px
- Desktop: 1024px and above

This product does not appear to need highly custom breakpoint logic. Standard breakpoints are sufficient if the content system is designed in modular blocks from the start.

Breakpoint behavior should follow these rules:
- content stacks vertically by default
- secondary modules move below primary content on smaller screens
- metrics, summaries, and topic cards collapse cleanly into single-column or simple two-column patterns
- navigation simplifies without removing core paths
- typography remains readable without becoming cramped

The design should use mobile-first media queries and progressively enhance layouts as space increases.

### Accessibility Strategy

krklino should target WCAG 2.2 AA as the minimum accessibility standard.

That is the correct level for this product because:
- it is public-facing
- it serves a broad civic audience
- older users are explicitly important
- it includes reading-heavy and comprehension-heavy content
- it relies on charts, summaries, and navigation patterns that can easily become inaccessible if not designed carefully

Key accessibility priorities include:
- text contrast meeting or exceeding recommended standards
- clear heading hierarchy and semantic page structure
- fully keyboard-accessible navigation and interactive controls
- visible focus indicators
- large enough touch targets for mobile users
- non-color-only meaning in progress cards, charts, and status communication
- descriptive alt text and image handling when images are used
- clear labels and instructions for search and any structured input patterns
- support for screen readers across summaries, cards, topic blocks, and navigation

Special attention should be paid to:
- chart accessibility
- article readability
- cognitive load in navigation and summaries
- plain-language labeling for non-technical users

### Testing Strategy

Responsive and accessibility testing should be built into normal design and implementation work, not left until the end.

**Responsive Testing**
- test on real mobile phones, not just browser emulation
- verify behavior on common tablet widths
- test desktop layouts at both standard and wide resolutions
- confirm that metric cards, topic blocks, and article layouts remain legible across sizes
- verify that image-supported cards in Direction 03 do not disrupt hierarchy on smaller screens

**Accessibility Testing**
- use automated accessibility testing tools during development
- test keyboard-only navigation for all critical flows
- test with screen readers such as VoiceOver
- validate focus order, skip links, landmarks, and semantic structure
- verify contrast manually for text, icons, chart labels, and status indicators
- check touch-target sizing on actual devices

**User Testing**
- include older users where possible
- test first-time orientation on mobile and desktop
- validate that search, topic browsing, and article discovery are understandable without explanation
- validate that contributors can understand guidance and recovery patterns clearly

### Implementation Guidelines

The implementation should reflect inclusive design from the component level upward.

**Responsive Development Guidelines**
- use mobile-first layouts and media queries
- prefer relative units for typography and spacing
- build cards and modules as flexible blocks that can stack or expand without breaking hierarchy
- prioritize content order carefully so the most important information appears first on smaller screens
- optimize any images for responsive loading and avoid large decorative media

**Accessibility Development Guidelines**
- use semantic HTML and proper landmarks
- ensure headings are hierarchical and meaningful
- provide ARIA only where needed, not as a substitute for good structure
- implement visible focus styles consistently
- make all interactive controls keyboard operable
- ensure charts and metrics have textual explanation
- keep status and validation messaging plain-language and specific
- preserve enough spacing, size, and contrast for older users and lower-confidence digital users

The final implementation should make krklino feel easier to use as screens get smaller, not merely smaller in layout.