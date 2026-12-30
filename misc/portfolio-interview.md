# Rujen Shakya’s portfolio interview

**Private working record · Updated 29 December 2026 · Jira access check pending**

Keep this file out of the public site. It contains the decisions and open questions needed to resume without the original chat. The earlier Round 1 restart instructions are obsolete.

## Resume here

Paste this into a new chat in the project.

> Read portfolio-interview.md and resume the Jira backlog access check. Keep it read-only and leave the website unpublished.

### Current task — Jira access · 29 December 2026

Rujen asked whether the [SCRUM project backlog on board 1](https://shakyarjn.atlassian.net/jira/software/projects/SCRUM/boards/1/backlog) is accessible. The page returned HTTP 200, but the backlog endpoint returned HTTP 401 Unauthorized. Browser access was unavailable. The Atlassian plugin was suggested. No authenticated connection was confirmed. No issues were read or modified.

**Next step** — Check whether Atlassian is now connected to `shakyarjn.atlassian.net`. If connected, verify read access to board 1 and its backlog, then report the result. If access is still unavailable, explain what connection or permission is missing. The local [website content backlog](docs/content-backlog.md) is separate from Jira. Do not create, edit or transition issues without a new request.

**Portfolio paused** — Q98 deferred launch. The redesign was pushed to GitHub on `redesign/astro-portfolio` at `25fbfd1`. Continue website work locally only when requested. Keep the notes local and the live site unchanged.

### Round 8 — Q98 answered, launch deferred

Rujen chose Home, About and Work with three summaries for the initial release (Q95), deferred additional personal material (Q96) and approved the editorial review (Q97), now complete. Keep Q53–Q66 deferred.

Q98 — Rujen postponed publishing and requested a GitHub push only. The local branch `redesign/astro-portfolio` tracks `rs_26/redesign/astro-portfolio` at `25fbfd1`. Verified GitHub main remained at `e6a005a`. Continue further changes locally in `redesign/` when requested. Keep updated interview notes and docs local. Do not merge, deploy or repeat the launch question unless Rujen reopens publication.

### Q91 — Approved for isolated development

Rujen answered yes on 29 December 2026. The [brief](docs/portfolio-brief.md) is approved for development only. The [backlog](docs/content-backlog.md) remains deferred. No deployment approval.

**Local preview.** Show the [local preview](http://127.0.0.1:4321/) and gather feedback on the homepage, About and work summaries in both themes. If necessary restart from `redesign/` with `npm run build` then `npm run preview -- --host 127.0.0.1 --port 4321`. See the [development guide](redesign/README.md). Do not repeat Q91 or reopen Q53–Q66 unless requested.

- Local branch `redesign/astro-portfolio` contains an isolated Astro site under `redesign/`. Home, About, Work and three work summaries are ready for review. Unfinished content stays hidden. Manual Notion Markdown export is staged locally for review.
- The live HTML matched the root of remote main at `e6a005a` except for Cloudflare email protection. GitHub reported a successful Pages run for this commit and the CNAME matches www.shakyarujen.com.np. The settings UI was unavailable. Recheck before release. Local backup archives are in `.git/portfolio-backup-20261229/`.
- Automated checks covered six pages at four widths, both themes, navigation, reduced motion and axe. The mobile Lighthouse homepage run scored 97 performance, 100 accessibility and 100 SEO. Manual screen reader review and field measurements remain open.

## Progress

Second design review — Q92–Q94 approved. About uses an interactive self-assessment radar on a 10-point scale. Product Management 9, Business Strategy 8, Data Analytics 7, AI & ML 5, Economics & Econometrics 5, Research 5, Leadership & Delivery 9, Technology & Engineering 6. Use title case for skill labels on both charts. Work uses an interactive Sankey diagram with equal-width connections between employers and skills. Continue the shared figure style on future major pages. Rujen liked the visual direction. Place figure captions directly below diagrams, before interactive explanations. Verified on About and Work. The launch copy review is complete. Q53–Q66 remain deferred. No release approval.

First design review — Rujen requested more readable spacing and role-first Experience entries. The local preview now uses looser heading and paragraph spacing, with the company and dates below each job title. Review [Experience](http://127.0.0.1:4321/about/#experience) before further refinements.

| Round | Subject | Status |
|---|---|---|
| 1 | Identity and audience | Complete |
| 2 | Personal brand | Complete |
| 3 | Structure and content | Complete |
| 4 | Visual identity | Complete, open to later revision |
| 5 | Case studies and research | Q51–Q52 answered, Q53–Q66 deferred |
| 6 | Personal narrative and copy | Answered, follow-ups deferred |
| 7 | Technical architecture and publishing | Q77–Q89 complete |
| 8 | First release | Q95 A, Q96 deferred, Q97 complete, Q98 launch deferred |

## Deferred content

- **Q53–Q66** — Ycotek measures and technical depth, Sipradi and Leapfrog examples, research status and permissions, testimonials and work in progress. See Round 5 for the original options.
- **Q70 and Q72** — Optional career anecdotes, personal interests and more about The TFM Crew in Patan, Lalitpur.
- **Q73 and Q75** — Current activities, reading, learning and research questions, plus the first essay. Its topic is agreed. Its text is unwritten.
- **Before public copy is finalized** — Check the latest résumé, verify claims and obtain permission for any employer or third-party material. The About portrait file is undecided.

## Recent history

- **27 December** — Rounds 1–4 completed. The original interview file was saved before those answers.
- **28 December** — Rujen liked the static homepage mockup with the original navy and teal palette, editorial serif type, geometric RS monogram, asymmetric layout and dotted Himalayan landscape. This replaced the Himalayan Mineral choice in Q40.
- **29 December** — Rujen answered Q51–Q52, deferred the rest of Round 5, answered Round 6 and approved the technology and publishing decisions through Q89. The stack diagram records the one-way Notion workflow. Q90 approved drafting the brief and backlog. Q91 approved isolated development.

## Interview record

### Context for the next interviewer

Rujen wants a personal and professional website hosted on GitHub that can grow with his career, research and independent projects. The résumé-informed interview replaced the initial generic questions. The source was `D:/Work/Resume_Rujen_2026_Dec.pdf`. Rujen mentioned an update, so check the latest résumé before finalizing public copy.

The résumé described 5+ years in product and agile delivery. It covered Ycotek (2025–present as recorded), Sipradi (2024–2025), Leapfrog (2019–2023), and earlier training, SME products and pricing work at Vianet and Worldlink. Research topics included Nepal Stock Exchange prediction with a convolutional neural network, economic input–output analysis, digital adoption and growth in South Asia, and external borrowing and foreign exchange reserves. Verify findings and publication rights before using these examples.

The existing single page uses “Rujen S.”, navy and teal, an animated network sphere, three expandable work summaries, research under Education, and email and LinkedIn links. Its project illustrations are conceptual. The redesign decisions below take precedence for future work.

At interview time the local branch was `rs_26`. The remote pointed to `shakyarjn/shakyarjn.github.io`, and the cached remote `main` contained a CNAME for `www.shakyarujen.com.np`. See the Q91 update for verification. Keep the live site, domain and deployment settings untouched.

### Round 1 — Identity, ambition and audience

These are Rujen’s answers, including recommendations he accepted. The percentages describe priorities, not measured visitor data.

- **Q1 — Identity.** A + H. AI & Data Product Manager and researcher/technology practitioner.
- **Q2 — Motivation.** Rujen wrote “B to E”. The working interpretation was B through E inclusive — international or remote opportunities, authority in AI and product management, consulting and entrepreneurship. No ranking was established.
- **Q3 — Five-year ambition.** B + E + F. Head, Director or VP of Product, founding a company and academic work. No fixed sequence.
- **Q4 — Audience.** International hiring managers and product leaders 35%, founders and executives 25%, recruiters 20%, peers 10%, academic collaborators 5%, general visitors 5%.
- **Q5 — Expertise.** Product strategy 35%, AI and technical work 25%, business and economics 15%, leadership and execution 15%, research 10%. Rujen plans to deepen his data science and machine learning skills. Distinguish learning goals from demonstrated experience.
- **Q6 — Writing.** A mix of product teardowns, AI experiments, product lessons, economics, data analysis, Nepal’s digital transformation, research and personal essays. No publishing schedule agreed.
- **Q7 — Personality.** 4/5. Strong personal identity with professional depth.
- **Q8 — Nepal.** B. Subtle cultural, visual and storytelling references.
- **Q9 — Opportunities.** Networking, advice and mentorship, research collaboration and startup partnerships, with discreet openness to employment.
- **Q10 — Visitor takeaway.** B + C + D. Build AI and data products that improve decisions. Connect technology, economics, data and human behaviour with business strategy and execution. Final homepage copy remains open.

### Round 2 — Personal brand and intellectual identity

- **Q11 — Identity weighting.** B. Product Manager 50%, Researcher 30%, Builder 20%. These weights describe identity, separate from the subject mix in Round 1.
- **Q12 — Name.** E. Rujen Shakya with an RS monogram.
- **Q13 — Introduction.** C. “Product Manager. Researcher. Builder.”
- **Q14 — Connecting theme.** A + B + D. Better decision-making through data, understanding complex systems and putting research into practice.
- **Q15 — Technical portfolio.** Reserve space for completed projects, experiments and technical writing. Rujen will build these over time. No invented projects or publication claims.
- **Q16 — Research ambitions.** Independent research and occasional publications, academic collaboration and peer-reviewed work, and applied research in technology companies. A PhD remains a possibility.
- **Q17 — Subject priorities.** AI product management, data science and machine learning, applied economics and econometrics, technology and economic development, then product strategy and entrepreneurship. Nepal’s digital economy is a distinctive area of application.
- **Q18 — Voice.** Curious, thoughtful, direct, confident, concise, warm and approachable. More analytical in research and technical writing.
- **Q19 — Opinions.** C. Express independent views supported by reasoning and evidence.
- **Q20 — Personal material.** Personal journey, hobbies, reading, principles, current interests and personal projects. Select other material only where meaningful.
- **Q21 — Entrepreneurship.** Mention entrepreneurial interests and build a public record of independent projects over time.
- **Q22 — Site concept.** A personal home for work, research, writing and experiments, with the polish of a professional portfolio and room for publishing. Communicate value in 30 seconds and reward a longer visit.

### Round 3 — Structure, content and experience

- **Q23 — Redesign boundary.** C. Retain useful elements and explore a substantially different design. Use a new branch only after brief approval. No changes to the existing live site.
- **Q24 — Architecture.** A homepage that tells a complete story, with dedicated pages for deeper exploration.
- **Q25 — Navigation.** Home, About, Work, Research, Writing, Lab, Contact. Integrate experience, education and skills into About and Work.
- **Q26 — Empty sections.** Prepare the structure privately and reveal sections as substantive content becomes available. Briefly introduce technical interests on the homepage. Avoid empty public pages.
- **Q27 — Homepage order.** Introduction, personal narrative, selected work, research, writing, lab, personal interests, contact. Show Writing and Lab highlights when ready.
- **Q28 — Case-study depth.** Concise summaries plus two or three selected deep dives demonstrating product judgment.
- **Q29 — Flagship work.** Lead with Ycotek’s higher-education AI analytics and ETL roadmaps and Sipradi’s executive BI dashboards and customer research. Feature Leapfrog’s distributed healthcare and EdTech delivery as supporting work. Keep Vianet and Worldlink in the career history.
- **Q30 — Evidence.** Subject to confidentiality and permission, use employer names, general responsibilities, anonymized decisions, recreated dashboards with synthetic data, reconstructed workflows or diagrams, and personal reflections. Use metrics and original screenshots only with evidence and clearance. No individual artifact has been cleared here.
- **Q31 — Research format.** Accessible summaries with methods, findings and limitations. Add interactive visualizations and reproducible notebooks where data and code can be published.
- **Q32 — Now.** Start with a small About section for current work, learning, research, reading and future interests.
- **Q33 — Résumé.** D. Available upon request only. No public résumé download or HTML résumé.
- **Q34 — Contact.** B. LinkedIn only. Existing [LinkedIn profile](https://www.linkedin.com/in/shakyarujen). Omit public email, forms and scheduling links from the redesign.
- **Q35 — Feeling.** Intelligent and analytical, minimal and timeless, sophisticated and approachable, with subtle calm and technological elements.
- **Q36 — Originality.** 4/5. Bespoke art direction, illustrations and interactions while preserving readability, accessibility, navigation and performance.

### Round 4 — Visual identity and art direction (complete)

**Rujen accepted Q37–Q50 and later revised Q40** and may revisit individual choices later. The alternatives below are retained for context. Approval of the visual direction does not authorize implementation.

#### Q37 — Which design directions should dominate?

A editorial minimalism, B computational elegance, C modern academic, D premium technology, E personal and artistic, F Swiss international.

**Accepted** — A 35%, B 30%, F 20%, C 10%, E 5%. Combine generous whitespace and precise grids with mathematical graphics and restrained personal details.

#### Q38 — Which references resonate, and what should we avoid?

Review [Brittany Chiang](https://brittanychiang.com/), [Distill](https://distill.pub/) and [Josh Comeau](https://www.joshwcomeau.com/). Invite other examples and specific likes or dislikes.

**Accepted** — Combine Chiang’s professional hierarchy, Distill’s visual research explanations and Comeau’s personal approach to technical teaching.

#### Q39 — How should themes work?

A light only, B dark only, C both with light default, D both with dark default, E follow system preference with a manual toggle.

**Accepted** — E. Give both themes equal design attention.

#### Q40 — Which palette feels most personal?

| Option | Palette | Colours in order |
|---|---|---|
| A | Ink and paper | Warm ivory `#F8F7F4`, charcoal `#202124`, slate `#626970`, deep blue `#2455A6` |
| B | Himalayan mineral | Limestone `#F5F3EE`, deep slate `#172A32`, mountain teal `#176B69`, muted copper `#AC603F` |
| C | Midnight intelligence | Midnight `#090E16`, graphite `#151D29`, soft white `#EDF2F7`, electric teal `#42E8CB` |
| D | Monochrome precision | White `#FAFAFA`, black `#111111`, neutral grey `#737373`, signal orange `#D94E20` |
| E | Academic indigo | Parchment `#F7F6F2`, ink `#191B2A`, indigo `#4338CA`, muted lavender `#A8A3C7` |

**Confirmed December 28** — Use the original site’s navy and teal palette in place of Himalayan Mineral. Keep the theme behaviour agreed in Q39.

#### Q41 — Which typography should define the site?

A modern sans-serif, B editorial serif, C geometric sans-serif, D monospace, E a combination.

**Accepted** — E. Newsreader for the name and prominent headings, Inter for body and navigation, IBM Plex Mono for technical labels, metadata and code.

#### Q42 — What should dominate the first screen?

A typography, B portrait, C generative artwork, D editorial split with portrait, E interactive composition.

**Accepted** — A + C. Lead with Rujen Shakya, the three-part introduction, a short description and “Explore work”, paired with an original computational visualization.

#### Q43 — Where should photography appear?

A large hero portrait, B small hero portrait, C prominent About portrait, D photography throughout, E no personal photography. An untracked local image was observed at `assets/profile_socials.png`. Its use is undecided.

**Accepted** — C. Consider candid images later.

#### Q44 — What visual concept represents the intellectual identity?

A evolving network, B mathematical landscape, C generative data points, D Nepal-inspired contours, E complex systems simulation, F economic data abstraction, G constellation of disciplines, H no central illustration.

**Accepted** — B + C + D. A mathematical surface made of points and contours that subtly suggests the Himalayas. Consider repeating the motif across the site.

#### Q45 — How should Nepal influence the design?

A Himalayan contours, B Newari geometry, C architectural and landscape colours, D Kathmandu and Lalitpur photography, E occasional Devanagari, F coordinates and local time, G Nepal-focused research and writing, H location only.

**Accepted** — A + C + G with occasional D and F.

#### Q46 — How much motion should the site use?

1 almost static, 2 subtle transitions, 3 scroll reveals and animated diagrams, 4 bespoke artwork and page transitions, 5 cinematic scrolling.

**Accepted** — 3.5/5. One distinctive animated centerpiece, restrained motion elsewhere, visitor-controlled scrolling and reduced-motion support.

#### Q47 — Which layout feels right?

A centered, B asymmetric editorial grid, C modular cards, D full-width sections, E fixed sidebar, F editorial grids plus reading columns.

**Accepted** — F. Use asymmetry on the homepage and comfortable reading widths for long articles.

#### Q48 — How should work and research be illustrated?

A screenshots and mockups, B technical diagrams, C interactive data visualizations, D abstract illustrations, E photography, F minimal imagery.

**Accepted** — B + C with authorized reconstructed mockups when useful. Explain the problem and approach through the visuals.

#### Q49 — What should the RS monogram look like?

A typographic RS., B custom geometry, C interlocking letters, D mathematical or grid-based symbol, E signature, F full name alone.

**Accepted** — B + D. Keep the mark recognizable at favicon size.

#### Q50 — Which design elements should be excluded?

**Accepted** — Exclude generic AI imagery, excessive neon gradients, pervasive glass effects, skill percentage bars, typing effects, floating technology logos, excessive rounded cards, unnecessary loading screens, disruptive custom cursors, scroll hijacking, generic stock photography, fabricated statistics or testimonials, and empty filler sections. Keep factual claims verifiable.

### Round 5 — Case studies and research evidence (partially complete)

**Q51 accepted. Q52 answered (A + B + C).** Stakeholders wanted the newest AI models and infrastructure and multiple ML models for a sales pitch. Rujen highlighted noise in the data and assessed implementation risks against engineering capacity, skills and past experience. The resulting roadmap prioritized making data reliable for analysis and ML, then building the analytics product and supporting data and AI infrastructure. This records a planning decision. Implementation and outcomes are unverified. Q53 measures need further thought. Q54–Q66 remain unanswered. No employer material is cleared for publication.

#### Ycotek

- **Q51 — Confirmed emphasis.** Lead with AI-native higher education analytics, translating business needs into data products and connecting analytics to data infrastructure. Show product judgment through roadmap prioritization.
- **Q52 — Confirmed example.** Use the roadmap trade-off described above. Keep the client anonymous and distinguish the plan from measured results.
**Deferred from Q53 onward.** The following Round 5 recommendations are proposals only.

- **Q53 — Which measures can you substantiate and share?** Consider modules, integrations, team composition, releases, processing time, data quality, manual effort, adoption and feedback. Recommend two or three defensible measures. Use scope measures if business impact is confidential.
- **Q54 — How technical should the story be?** A business strategy, B requirements and workflows, C architecture and ETL, D AI functionality, evaluation and limitations, E a layered account of all applicable areas. Recommend E, distinguishing Rujen’s work from engineering and data science contributions.

#### Sipradi

- **Q55 — What should lead the story?** A executive dashboards, B customer research informing strategy, C B2B and B2C service improvements, D management decisions informed by data, E hands-on analytics. Recommend D + E supported by A and B.
- **Q56 — Which domains did the dashboards cover and which decisions did they support?** Consider sales, customer experience, after-sales service, inventory, finance, marketing, retention, operational efficiency and branch performance. Recommend one dashboard tied to a specific management decision.
- **Q57 — What changed after the work?** Consider reporting time, manual effort, satisfaction, service delivery, management visibility, adoption and data consistency. Recommend a documented before-and-after comparison or a supported qualitative outcome.
- **Q58 — Should the site include a recreated dashboard?** A static mockup, B interactive filters and drill-downs, C data transformation walkthrough, D interactive visualization with methodology, E written case only. Recommend D using independent visuals and synthetic data with no confidential details.

#### Leapfrog

- **Q59 — Which leadership capabilities should stand out?** A distributed international teams, B product ownership and backlogs, C Agile and Scrum leadership, D healthcare and EdTech delivery, E stakeholder negotiation, F mentoring, G regulated delivery risks. Recommend A + B + E + G, with F in support.
- **Q60 — What was your leadership scope?** Ask about simultaneous teams, sizes, products, locations, engagement duration, release frequency, people mentored and difficult delivery situations. Recommend verifiable, shareable measures of scope and complexity. Accurate ranges are welcome.

#### Academic and independent research

- **Q61 — Which research should lead?** Recommended order is Nepal Stock Exchange prediction (CNN), South Asian digital adoption and economic growth (Difference-in-Differences), macroeconomic input–output analysis (Python), then external borrowing and foreign exchange reserves (OLS regression).
- **Q62 — What is the status of each of those four projects?** A completed assignment, B completed paper, C published research, D unpublished independent research, E working prototype or notebook, F incomplete and worth revisiting, G material unavailable. Recommend labeling each accurately, including peer review status where applicable.
- **Q63 — Should earlier research be revisited?** Recommend revisiting the NEPSE project as a potential first Lab entry. Explore time-series validation, simple baselines, alternative models, error analysis, interactive visuals, reproducible notebooks and limitations.
- **Q64 — What research material should be public?** A summaries, B papers, C code and notebooks, D redistributable datasets, E interactive reproductions, F methods and limitations. Recommend all applicable formats subject to ownership, publication rights and research quality.

#### Evidence and credibility

- **Q65 — Should the site include testimonials?** A none, B selected LinkedIn recommendations with permission, C direct testimonials, D both sources. Recommend B if suitable and authorized, secondary to demonstrated work.
- **Q66 — How should ongoing projects appear?** A completed projects only, B clearly labeled work in progress, C public development journal, D meaningful milestones and experiments, E both B and D. Recommend E once there is substantive material.

### Round 6 — Personal narrative and copy (answered)

Rujen accepted the following directions. Final wording and publication still require brief approval.

- Q67 D — “I build AI and data products that help people make decisions. My research explores how technology shapes economies, especially in South Asia.”
- Q68 Yes — short first-person homepage narrative (60–100 words) about what people need to make better decisions, linking to About.
- Q69 E led by C — open About with a turning point, then include a concise career timeline, education and personal interests.
- Q70 — The story developed in stages. At Worldlink and Vianet, sales, interviews and primary research brought Rujen face to face with customer pain points. He learned that addressing them is the purpose of building solutions. At Leapfrog, software delivery, product ownership and engineering team leadership showed him how technology can address business and customer problems. At Sipradi, he dug into analytics and customer behaviour to ground decisions in evidence. At Ycotek he brought customer problems, product management, AI and data together in AI-native business analytics. At both Sipradi and Ycotek, he drew on applied economics to think about causation and how human behaviour affects the design and adoption of solutions. Further anecdotes optional. No specific causal findings claimed.
- Q71 Yes — start with the decision, question the data and respect engineering capacity. Include in About.
- Q72 B + E + G + I + J — travel and exploration, sports and fitness, economics and philosophy, community involvement, personal values and experiences. Rujen founded The TFM Crew, a run club based in Patan, Lalitpur. Revisit the club story and personal details later.
- Q73 Yes — dated Now section in About covering work, learning and a research question, with reading and projects when available. Specific updates deferred.
- Q74 Yes — balanced launch. Prioritize introduction, About, experience, verified work summaries, cleared research and LinkedIn. Aim for one or two deep dives when ready. Writing and demos optional at launch.
- Q75 Yes — first essay direction “Before You Build an AI Product, Understand Your Data”. Revisit details later. Keep employer information private.
- Q76 Yes — “Working on an AI product or researching technology in South Asia? I’d love to compare notes.” Link “Connect on LinkedIn ↗”.

### Round 7 — Technical architecture and publishing

[Technology stack picture](docs/technology-stack.png) · [Editable SVG](docs/technology-stack.svg)

Rujen accepted Q77 and Q79–Q86 as recommended and chose D + E for Q78. These are design decisions only. GitHub’s unauthenticated Pages endpoint returned 404 on December 29. See Q91 for the subsequent verification. Confirm the latest résumé privately before finalizing copy.

- Q77 Astro static multipage site with TypeScript, custom CSS, Markdown and MDX.
- Q78 Notion writing with synchronization plus local Markdown and optional interactive MDX. Include templates and a publishing guide. See Q87–Q89 for the approved workflow.
- Q79 Canvas landscape with gentle continuous movement, subtle cursor response, static fallback and reduced motion.
- Q80 Subtle page transitions and reveals, interactive research charts, keyboard-accessible case diagrams, linkable case studies and reading time. Add filters and search as the library grows.
- Q81 Target WCAG 2.2 AA, keyboard and screen reader access, both themes, reduced motion, text alternatives, touch support and layouts from small phones to ultrawide.
- Q82 Target Lighthouse performance, accessibility and SEO scores of 95+ each, LCP ≤ 2.5 s, CLS ≤ 0.1 and INP ≤ 200 ms. Local fonts, responsive images, deferred scripts and lightweight animations.
- Q83 Titles, descriptions, sharing images, generated preview cards, structured data, canonical URLs, sitemap and robots.txt. RSS with first publication. Search Console optional later.
- Q84 No visitor tracking at launch. Revisit later.
- Q85 Preserve GitHub Pages and www.shakyarujen.com.np. Publish only reviewed public output. Exclude private documents, résumé source and drafts.
- Q86 After brief approval, verify hosting, snapshot existing site, isolate development on a new branch, preview locally, review layouts and themes, refine and test. Require explicit deployment approval, verify after launch and retain a rollback plan.

### Round 7.1 — Notion workflow (approved)

Rujen accepted all three recommendations.

- Q87 B — Import one way from Notion into local Markdown. Review changes locally and use the approved Git version for releases.
- Q88 — Write essays, research summaries, case-study narratives, About, personal stories and Now in Notion. Maintain interactive visualizations, experiments, components, design and configuration locally in Markdown, MDX and code.
- Q89 C — Manually select and import ready entries, preview the result and approve it before publication. Editing Notion or importing content never triggers publication.

## Maintaining this checkpoint

When saving a new checkpoint, update the date, current question, progress table and backlog together. Record the user’s actual choices beside their question numbers. Mark any changed decision as superseding the earlier one. Keep factual claims, proposed copy and publication permissions distinct. Preserve numbering when revisiting deferred questions.

Use the latest explicit user instructions if they differ from this record. Ask independent questions together and recommend an answer that “yes” accepts. Look up available facts before asking. Revisit only decisions affected by new answers.

[PORTFOLIO-REBUILD.md](./PORTFOLIO-REBUILD.md) also contains a dated interview snapshot and an archive of the original site. Its restoration steps apply only to an explicit restore request. The archive is unnecessary for continuing the interview.
