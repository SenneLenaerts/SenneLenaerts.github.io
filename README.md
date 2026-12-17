# Portfolio | Senne Lenaerts

Source for [sennelenaerts.github.io](https://sennelenaerts.github.io), a Jekyll site hosted on GitHub Pages.

## Preview locally

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000. GitHub Pages builds the site itself on every push; `_site/` is not committed.

## Where things live

| To change | Edit |
| --- | --- |
| Add or edit a game project | `_projects/<name>.md` (start from `_projects/_template.md`) |
| Add or edit a written work | `_writing/<name>.md` (start from `_writing/_template.md`) |
| Home page carousel | `featured: true` and `featured_order` on a project or work |
| About Me games, books and music | `_data/about_me.yml` |
| Site title, roles, social links, menu | `_config.yml` |
| Page shell (head, header, footer, scripts) | `_layouts/default.html` |
| Project page template | `_layouts/project.html` |
| Colors | `assets/css/theme.css` |
| Images and videos | `ContentFiles/` |
