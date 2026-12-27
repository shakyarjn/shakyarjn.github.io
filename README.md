# Rujen S. — Product Manager, AI & Data

A standalone portfolio in HTML, CSS and JavaScript. All fonts, graphics and scripts ship with the site. No build, package installation, API keys or database are required.

## Preview locally

Open `index.html` in a modern browser. For an HTTP preview with Python 3, open PowerShell in this folder and run

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Visit [the local site](http://127.0.0.1:8000/). Press Ctrl+C in PowerShell to stop the server.

## Update the site

- Edit the text in `index.html`. Keep section IDs in sync with the header links. Update the title, description and social metadata in the head when changing the positioning.
- Copy a complete `details` element inside `#work` or `.timeline` to add a project or job. The `summary` is the clickable heading. Use the `open` attribute for entries that should start expanded.
- Update both the visible email address and the `mailto:` link in `#contact`. Keep the phone number, résumé and confidential project material outside the repository.
- Adjust colors and typography in `style.css`. The menu, section highlighting, scroll reveals and canvas animation live in `site.js`.
- Keep local paths relative and match filename capitalization. The SVG illustrations are conceptual. Replace `assets/preview.png` with a 1200 × 630 image when the hero changes.
- [Space Grotesk](https://github.com/google/fonts/tree/main/ofl/spacegrotesk) and [Inter](https://github.com/google/fonts/tree/main/ofl/inter) are variable fonts. Keep their accompanying OFL licenses in `assets`.

## Publish on GitHub Pages

1. Sign in to the GitHub account that will host the site. Create a public repository for free hosting. Choose a project name such as `portfolio-rs` for a project URL, or name the repository `USERNAME.github.io` for the account homepage. Replace USERNAME with the actual account name.
2. Use **Add file → Upload files** or the upload link on the empty repository. Drag in `index.html`, `style.css`, `site.js`, `README.md` and the entire `assets` folder. Confirm that `index.html` sits at the repository root. Commit to the default branch, usually `main`.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select the branch containing the files, choose **/(root)** and save.
4. Wait for the Pages workflow in **Actions** to succeed. Open **Settings → Pages → Visit site**. The project URL will look like `https://USERNAME.github.io/portfolio-rs/` and the account homepage like `https://USERNAME.github.io/`.
5. For social crawlers that require absolute URLs, edit the `og:image` value in `index.html` to use the full published HTTPS address of `assets/preview.png`. Include the project name for a project site. Commit the change. Update this value if the site moves.
6. Verify the live page on desktop and mobile. Check that both fonts and graphics load, Tab reaches the controls, Enter opens a case study, Escape closes the mobile menu, and the contact links have the intended destinations. With reduced motion enabled, the sphere should remain still.

Subsequent commits to the selected branch trigger publication automatically. See [GitHub’s publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) for configuration details.
