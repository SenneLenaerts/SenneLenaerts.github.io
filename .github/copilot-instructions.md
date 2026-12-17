# Portfolio Contributor Guide

Use this guide when changing Senne's portfolio. Keep the site consistent, easy to extend, and free of duplicate styles, behavior, and content.

## Project layout

- This is a static Jekyll site (GitHub Pages) using HTML, Liquid, CSS, and JavaScript. Follow the patterns already used in nearby files; do not introduce another framework or build system for a small feature.
- Site-wide settings live in `_config.yml`: site title and description, author roles, `social` links (header Contact menu and footer), `navigation` (header menu), collections and defaults.
- Every page uses `_layouts/default.html`, which holds the `<head>`, link-preview tags, header, footer and the shared scripts. A page lists its extra stylesheets and scripts in front matter as `styles:` and `scripts:` (paths under `assets/css/` and `assets/js/`, without the extension). Do not copy the `<head>` or script tags into a page.
- Pages live in `Pages/` with lowercase folder URLs set by `permalink:` (`/`, `/about/`, `/projects/`, `/writing/`). Old `.html` URLs keep working through `redirect_from:`.
- Shared Liquid markup lives in `_includes/`: `site-header.html`, `site-footer.html`, `social-links.html`, `status-label.html`, `project-list.html` (Projects page cards), `project-cover.html` (a card image with hover trailer), `project-media.html` (media viewer) and `lightbox.html`.
- Styles: shared styles in `assets/css/main.css`, theme variables in `assets/css/theme.css` (linked before `main.css` in `_layouts/default.html`; all local CSS/JS links get a `?v=<build time>` suffix so deploys aren't hidden by browser caches), reusable components in `assets/css/components/<name>.css`, and page-only styles in `assets/css/pages/<page>.css`.
- Shared CSS classes to reuse before writing new rules: `.eyebrow` / `.eyebrow--small` (small caps labels), `.status-label.is-in-progress|is-completed|is-on-hold` (status colours), `.button-plain` (removes the template button look from icon, arrow and image buttons) and `.close-button` (round close button in `components/showcase.css`; set only `top`/`right` per use).
- Scripts: shared template behaviour in `assets/js/main.js`, reusable components in `assets/js/components/` (`media.js` for `PortfolioMedia.playVideo/pauseVideo/prefersReducedMotion`, loaded on every page; `carousel.js` for every `[data-carousel]`, `showcase.js` for card video previews, the Writing dialogs, media viewers and the lightbox), and page-only behaviour in `assets/js/pages/<page>.js`. New code should be plain JavaScript; jQuery is only kept for the template scripts.
- Keep portfolio images, GIFs, and videos in `ContentFiles/`; use the exact filename casing and the `/ContentFiles/...` URL convention. Use WebP or JPG for screenshots (about 1920 px wide at most) and MP4 under ~10 MB for videos. Full-quality source files stay out of git (see `.gitignore`).
- `_site/` is generated output and is not tracked. Never edit it. Preview with `bundle exec jekyll serve`.

## Working with the codebase

- Check the relevant source files, existing patterns, references, and worktree status before editing. The worktree may contain unrelated user changes; preserve them.
- Reuse before creating: search for an existing token, component, selector, helper, event handler, or data structure that meets the request, then extend it where appropriate.
- In particular, reuse existing theme colors and button hover/focus behavior. Do not add a new color or interaction style when an existing token or component can do the job. Add a theme token only for a genuinely new, reusable semantic value.
- Keep shared markup, styles, and behavior in their shared locations. Add page-specific code only when it is truly page-specific; do not copy existing shared CSS or JavaScript into a page.
- Keep changes focused. Before renaming or deleting files, search all HTML, Liquid, CSS, JavaScript, YAML, and documentation references. Do not add backup or generated-copy folders.
- Preserve existing routes, anchors, IDs, and intended behavior unless the request calls for changing them; update dependent links and selectors together when a change is needed.
- When explaining a change, point to the exact file, selector, or YAML field that controls it.

## Pages, styles, and behavior

- Give Jekyll-processed pages valid front matter and follow the structure of the closest existing page.
- Use semantic headings and HTML. Use links for navigation and buttons for actions; make controls keyboard accessible and give icon-only controls accessible names.
- Use existing `--color-*` variables from `assets/css/theme.css` for colors. Maintain responsive behavior, visible focus states, and existing hover conventions.
- Preserve reduced-motion behavior, especially for animated or video media. Prefer native browser capabilities and existing libraries/helpers over new dependencies.
- Add meaningful `alt` text to informative images and `alt=""` to decorative images. Video thumbnails should have an appropriate still image or poster fallback when available.
- Keep vendor code and minified vendor files unchanged unless the task specifically requires changing that dependency.

## Content

- Each project is one Markdown file in `_projects/` (copy `_projects/_template.md`, which lists every field). `kind: project` or `kind: prototype` picks the section on the Projects page, `order` sorts within it, and each card links to the project's own page (`/projects/<file-name>/`, layout `_layouts/project.html`): media viewer with an info panel (summary plus one facts table: status, type, made for, year, role, team, duration, engine, platforms), an optional Play bar (`play_url`), the Markdown body under "About this project", a Links sidebar (only when `links` are set) and "More of my work". There are no project pop-ups.
- Each written work is one Markdown file in `_writing/` (copy `_writing/_template.md`, which lists every field). Cards on `Pages/writing.html` link to the work's own page (`/writing/<file-name>/`, layout `_layouts/writing.html`, styles `pages/project` + `pages/writing-work`): cover (`_includes/writing-cover.html`) beside type, title, logline, facts table, themes and link buttons; then Synopsis (Markdown body), an optional Excerpt (`excerpt_text`; Jekyll reserves `excerpt`) and "More of my writing". There are no writing pop-ups.
- The home page carousel shows every project and written work with `featured: true`, sorted by `featured_order`. There is no separate featured list.
- `status` is one of `in_progress`, `completed` or `on_hold`; the readable label comes from `_includes/status-label.html`. Do not store a separate label.
- Leave optional fields out instead of setting them to `""`.
- About Me content lives in `_data/about_me.yml` and is rendered in `Pages/about.html`. Keep the `games`, `books`, and `music` lists there, with media paths pointing to files in `ContentFiles/`.
- Use lowercase kebab-case file names for new projects and works; the file name becomes the URL.
- Escape dynamic text in Liquid output unless raw HTML is explicitly required and safe.

## Validation and cleanup

- Run the smallest relevant validation. For Jekyll changes, run `bundle exec jekyll build --destination <temporary-path>`.
- For UI changes, inspect the rendered page at relevant desktop and mobile widths; exercise affected links, dialogs, galleries, and controls, and check the browser console when available.
- Verify that changed pages load the intended CSS and JavaScript, that local media URLs resolve, and that in-page links and accessibility behavior still work.
- Review the final diff and worktree status. Run whitespace checks on changed source files; do not mass-format or “clean up” unrelated/generated files to silence unrelated warnings.
- Remove only temporary output created for the validation, and leave unrelated user changes untouched.
