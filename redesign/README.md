# Rujen Shakya · local redesign

Use Node 24 and run these commands inside `redesign/`. The root website is unchanged.

- `npm ci` installs the locked dependencies.
- `npm run dev` starts the local Astro editor preview.
- `npm run build` generates static files, checks links and generates social cards.
- `npm run preview -- --host 127.0.0.1 --port 4321` serves the reviewed build locally.
- With the preview running, `node scripts/test.mjs` checks the six core routes in local Chrome at four widths and runs axe in both themes. Screenshots go in ignored `review/`.
- `node scripts/mountains.mjs` regenerates the offline artwork after changes to the terrain function.

## Import selected writing

1. In Notion export only the selected page in Markdown format and extract the .md file privately. Keep attachments outside this project.
2. Run `npm run import -- "path/to/Page.md" writing/essay-name`. Other keys include research/study-name, work/project-name, profile/about and profile/now. Use lowercase slugs with hyphens. The importer writes only to ignored `imports/`, rejects embedded assets and HTML, and refuses to overwrite an existing import.
3. Check the text, attribution, privacy, formatting and links. Compare against the existing file. Manually merge approved text into `src/profile/` for About or dated Now updates, or `src/content/<group>/<slug>.md` for articles. Keep private drafts outside src. Remove the reviewed staging copy before importing the same key again.
4. For articles, complete title, short summary, tag, quoted year, numeric order and optional ISO date. Set published to true only for material cleared for public output. Use trusted local MDX for interactive projects in `src/content/lab/`. Review components and provide a text alternative. The first eligible item reveals its section. The first essay exposes the feed link.
5. Preview locally, inspect the diff and output and retain the reviewed version in Git. No import, edit or build triggers deployment.

## Release boundary

Keep the repository root, notes, drafts, credentials, tests and exports private. Only the contents of the reviewed dist directory are candidates for release. No deployment workflow is installed. After separate launch approval, verify the current main revision and Pages configuration again, preserve CNAME and the existing domain, and plan the rollback to the last verified production revision.
