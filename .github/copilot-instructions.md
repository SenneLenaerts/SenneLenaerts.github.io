# Portfolio Contributor Guide

Use this guide when changing Senne's portfolio. Keep the site consistent, easy to extend, and free of duplicate styles, behavior, and content.

## Project layout

- This is a static Jekyll site using HTML, Liquid, CSS, and JavaScript. Follow the patterns already used in nearby files; do not introduce another framework or build system for a small feature.
- Put pages in `Pages/`, shared Liquid markup in `_includes/`, and reusable structured content in `_data/*.yml`.
- Use `_includes/site-header.html` and `_includes/site-footer.html` for the shared site chrome.
- Put shared styles in `assets/css/main.css` and shared theme variables in `assets/css/theme.css` (imported by `main.css`). Put page-only styles in `assets/css/pages/<page>.css`.
- Put shared JavaScript in `assets/js/main.js` and page-only behavior in `assets/js/pages/<page>.js`. Load scripts in the order required by their dependencies and keep page-specific code off unrelated pages.
- Keep styles, scripts, fonts, and vendor files in `assets/`. Keep portfolio images, GIFs, and videos in `ContentFiles/`; use the exact filename casing and the existing `/ContentFiles/...` URL convention. Do not reintroduce old `/images/...` paths or duplicate asset folders.
- `_site/` is generated output, not source. Never edit it directly. Build to a temporary destination when validating so the tracked/generated copy is not overwritten.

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

## Content and YAML

- Put repeated or structured content in `_data/*.yml` rather than duplicating it in page markup. Escape dynamic text in Liquid output unless raw HTML is explicitly required and safe.
- Home-page carousel content lives in `_data/featured_work.yml` and is rendered in `Pages/index.html`. Its current visibility filter uses `in_progress` and `completed`; keep `status_label` consistent with `status`. `media_fit: cover` opts into cover sizing; otherwise media uses the default fit. Optional `video`, `poster`, and `background_image` fields are supported by the current template.
- Projects and prototypes live in the `projects` and `prototypes` lists in `_data/projects.yml`. `Pages/Projects.html` renders both through `_includes/project-showcase-list.html`; add or edit entries in YAML rather than hard-coding cards or dialogs in the page.
- Project entries can use `id`, `title`, `audience`, `image`, `image_alt`, `video`, `poster`, `tags`, `role`, `year`, `duration`, `description`, and `gallery` fields. `duration` is optional free-form text describing time spent or time in progress. Each `gallery` entry can contain an `image` or `video`, an optional `poster` for video previews, and `alt` text. Use a still image or GIF for `image`; a video can provide the card preview, and `poster` supplies a still fallback. Keep paths pointed at files in `ContentFiles/`.
- Written works live in the `works` list in `_data/writing.yml` and are rendered in `Pages/Writing.html`. Entries can use `id`, `title`, `type`, `status`, `duration`, `description`, `details`, and `url`. `duration` is optional free-form text describing time spent or time in progress.
- About Me content lives in `_data/about_me.yml` and is rendered in `Pages/AboutMe.html`. Keep the `games`, `books`, and `music` lists there, with media paths pointing to files in `ContentFiles/`.
- Use lowercase kebab-case IDs for new entries. IDs may be used to generate dialog IDs or anchors, so do not rename existing IDs without updating every dependent reference.
- Add new content to an existing data file and renderer when they already serve the purpose. Do not create a second JSON/YAML format for the same content.

## Validation and cleanup

- Run the smallest relevant validation. For Jekyll changes, run `jekyll build --destination <temporary-path>` instead of building over `_site/`.
- For UI changes, inspect the rendered page at relevant desktop and mobile widths; exercise affected links, dialogs, galleries, and controls, and check the browser console when available.
- Verify that changed pages load the intended CSS and JavaScript, that local media URLs resolve, and that in-page links and accessibility behavior still work.
- Review the final diff and worktree status. Run whitespace checks on changed source files; do not mass-format or “clean up” unrelated/generated files to silence unrelated warnings.
- Remove only temporary output created for the validation, and leave unrelated user changes untouched.
