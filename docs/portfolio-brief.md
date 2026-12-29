# Rujen Shakya · Portfolio design and development brief

**29 December 2026 · Version 1 · Approved for isolated development**

Q90 authorized preparation of this brief. Rujen approved isolated development at Q91. Publishing requires a separate decision. Keep this document, the [interview](../portfolio-interview.md) and the [content backlog](content-backlog.md) out of the public build.

## 1. What a visitor should understand

Within 30 seconds, a visitor should know what Rujen builds, what he studies and where to find evidence of his work. A hiring manager should be able to follow a product decision from problem to rationale. A collaborator should be able to inspect a research method and its limitations. Both should have a clear path to LinkedIn.

Lead with AI and data product management. Show how research into economics, technology and human behaviour informs product decisions. Give independent projects space to grow. The identity balance is 50% product manager, 30% researcher and 20% builder.

| Audience priority | Weight | First useful destination |
|---|---:|---|
| International hiring managers and product leaders | 35% | Work |
| Founders and executives | 25% | Selected product decisions |
| Recruiters | 20% | About and experience |
| Industry peers | 10% | Writing and Lab |
| Academic collaborators | 5% | Research |
| General visitors | 5% | Personal story |

These weights guide design. For subject coverage, aim for product strategy 35%, AI and technical work 25%, business and economics 15%, leadership and execution 15%, and research 10%. Keep employment interest discreet. Welcome networking, mentoring, research collaboration and startup partnerships.

## 2. Homepage and voice

Use first person, concrete examples and short sentences. Express opinions with reasons. Distinguish current skills from learning goals. Write technical pieces with enough detail to examine the evidence.

**Agreed opening**

> Rujen Shakya
>
> Product Manager. Researcher. Builder.
>
> I build AI and data products that help people make decisions. My research explores how technology shapes economies, especially in South Asia.
>
> Explore work

Pair the opening with the animated Himalayan landscape. Keep the name, description and link readable before any animation loads. Follow with the personal story, selected work, research, writing, Lab, personal interests and contact, in that order. Omit sections without material. The homepage should tell a complete story on its own.

**Proposed personal introduction for copy review**

> I started my career asking customers what made their work difficult. Later, leading software teams, I learned how to turn those conversations into products. Working with customer data raised another question for me. How do we know whether a solution actually helped?
>
> That question still guides my work. I draw on product management, data analysis and applied economics to understand what people need, what the evidence supports and what a team can build.

Link to About for the longer story. Close with the agreed invitation.

> Working on an AI product or researching technology in South Asia? I’d love to compare notes.
>
> [Connect on LinkedIn ↗](https://www.linkedin.com/in/shakyarujen)

LinkedIn is the only public contact channel. Share the résumé on request. Exclude public email, contact forms, scheduling links, résumé downloads and a separate HTML résumé.

## 3. Navigation and launch content

Use the following navigation order. Reveal a destination only when it has useful content. Give each case study, article and research entry a stable link. Include experience and skills where the work demonstrates them.

| Destination | Reader experience | Publication condition |
|---|---|---|
| Home | Opening, narrative and selected highlights | Core launch page |
| About | Career turning points, timeline, education, principles, interests and a dated Now section | Verify roles and education. Include portrait and Now when ready |
| Work | Concise summaries with deeper accounts of selected decisions | Start with verified summaries. Aim for one or two deep dives at launch if cleared, growing to two or three |
| Research | Plain-language question, method, findings and limitations | Confirm project status and public rights before featuring a study |
| Writing | Essays, product lessons and independent analysis with reading time | Reveal with first finished piece and RSS feed |
| Lab | Technical experiments and reproducible demonstrations | Reveal with substantive material |
| Contact | LinkedIn invitation | Reachable from navigation and homepage |

### About

Trace the progression from customer interviews and sales at Worldlink and Vianet through engineering leadership at Leapfrog, customer analytics at Sipradi and AI analytics at Ycotek. Explain how applied economics shaped Rujen’s thinking about causation and behaviour. Include three principles in his own voice.

1. Identify the decision someone needs to make.
2. Check what the data can reliably answer.
3. Plan around the team’s capabilities and constraints.

Make room for travel, running, community, philosophy and personal values. Rujen founded The TFM Crew in Patan, Lalitpur. Add further details after review. Keep current interests and learning separate from completed achievements.

### Work and research

Lead with Ycotek and Sipradi. Feature Leapfrog as supporting work. Keep Worldlink and Vianet in the career timeline. For each deep dive, explain the problem, constraints, alternatives, Rujen’s contribution, decision and supported outcome. Distinguish team contributions. Use diagrams, original reconstructions or synthetic examples only when cleared and label them accurately.

**Ycotek story for private drafting.** A sales opportunity created pressure to adopt several new models and infrastructure choices. Rujen raised concerns about noisy data and engineering capacity. The roadmap put data reliability ahead of further analytics and AI development. The evidence so far establishes the sequence chosen. Delivery, performance gains and sales outcomes remain unverified.

For research, make methods and limitations accessible before offering code, notebooks, datasets or interactive figures. Verify each artifact independently. The [backlog](content-backlog.md) preserves the deferred decisions, including which research to lead with.

## 4. Visual and interaction direction

Follow the December 28 concept. Combine editorial typography, precise grids, generous whitespace and a computational landscape. Use subtle references to Nepal through contours, local context, occasional photography and research. Avoid stock AI imagery, heavy effects, typing animations, skill bars and decorative interface elements that compete with the work.

| Element | Direction |
|---|---|
| Identity | Custom geometric RS monogram legible at favicon size. Full name in the opening |
| Layout | Asymmetric homepage, comfortable reading columns for long pieces, portrait on About |
| Colour | Original navy and teal. Existing dark anchors are `#080e13`, `#44eed1`, `#f4f8fa`, `#a3b3be` and `#22313b`. Tune light-theme colours for contrast during review |
| Theme | Follow system preference with a manual switch. Give both themes equal attention |
| Type | Newsreader for display, Inter for body and navigation, IBM Plex Mono for metadata and code. Serve fonts locally |
| Art | Canvas landscape made of data points and contours. Gentle motion and subtle pointer response. Provide a static fallback |
| Interaction | Restrained transitions and reveals, interactive charts and keyboard-accessible diagrams. Keep scrolling under visitor control. Add filtering and search when archives grow |

On narrow screens prioritize text and the primary action, then artwork. Support touch, visible keyboard focus and reduced motion. Never rely on animation, colour or hover alone to communicate information.

## 5. Architecture and editorial workflow

[Stack diagram](technology-stack.png) · [Editable SVG](technology-stack.svg)

Build a static multipage site with Astro, TypeScript, custom CSS, Markdown and MDX. Use reusable content templates. Load interactive code only where needed. Provide a short guide covering authoring, importing, previewing and publishing.

| Authoring location | Material |
|---|---|
| Notion | Essays, research summaries, case narratives, About, personal stories and Now |
| Local Markdown, MDX and code | Technical experiments, interactive visuals, components, design and configuration |

1. Manually select ready Notion entries for one-way import into local Markdown.
2. Review the changes, including links, media, attribution and publication rights. Flag conflicting local edits for review.
3. Preview locally with the rest of the site. Record the approved version in Git.
4. Release only reviewed public output after explicit publication approval. Editing or importing never publishes content. Keep credentials, drafts, raw exports and planning files outside the public output.

Include page titles, descriptions, canonical URLs, social previews, generated article cards, structured data, sitemap and robots.txt. Start without visitor tracking. Revisit analytics and Search Console later if useful.

## 6. Delivery and acceptance

**Before development** — Obtain approval of this brief. Verify the actual GitHub Pages source and domain configuration. The cached remote main branch includes `www.shakyarujen.com.np`, while the working branch lacks its CNAME. The public API check returned 404. The successful Pages run and live HTML match the root of main as of 29 December. Verify the settings again before release. Preserve the current site and existing work, establish a recoverable snapshot and create a separate development branch.

**During development** — Preview locally. Review the opening, About and a representative detail page at phone, tablet, desktop and ultrawide widths. Refine both themes and approve the visual treatment before extending it across the site.

| Review | Acceptance criteria |
|---|---|
| Content | Verify current résumé facts, claims and permissions. No placeholder pages, invented metrics, unapproved materials or private files |
| Navigation | All visible links work. Direct links, keyboard navigation, theme switching, touch and LinkedIn work across layouts |
| Accessibility | Target WCAG 2.2 AA. Check contrast, zoom, focus, screen reader navigation, reduced motion, chart alternatives and static fallback manually |
| Performance | Target Lighthouse performance, accessibility and SEO scores of 95+ each. Target LCP ≤ 2.5 s, CLS ≤ 0.1 and INP ≤ 200 ms. Record lab results separately from any available field data |
| Assets and publishing | Responsive images, local fonts, deferred scripts, valid previews and metadata. Inspect the built file list and verify no private content ships |
| Workflow | Verify a selected import can be reviewed locally without publishing, overwriting unrelated work or exposing credentials |

**Release** — Show Rujen the reviewed preview, test results, proposed deployment and rollback steps. Wait for separate launch approval. Preserve GitHub Pages and the domain. After release, check the domain, navigation, representative deep links and assets. Restore the known working release if critical checks fail.
