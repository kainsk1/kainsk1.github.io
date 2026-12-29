# Academic Homepage

A minimal, al-folio–inspired personal academic website built with Jekyll.
Designed for a graduate student in AI (UdeM · Mila).

## Structure

```
├── _config.yml               # site settings, author, nav
├── Gemfile                   # Jekyll + plugins
├── index.html                # about / landing page
├── _layouts/                 # default, page, post
├── _includes/                # head, site-nav (links under each title), footer
├── _pages/                   # publications, projects, cv, research questions (hidden)
├── _posts/                   # research write-ups (YYYY-MM-DD-slug.md)
├── _data/publications.yml    # structured list of papers
├── assets/
│   ├── css/main.scss         # all styles
│   ├── img/                  # profile.JPG lives here
│   └── pdf/                  # cv.pdf lives here
```

## Running locally

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## Deploying to GitHub Pages

1. Create a repo named `<username>.github.io`.
2. Push the contents of this folder to the `main` branch.
3. In *Settings → Pages*, set **Source** to `Deploy from a branch` → `main`.
4. Update `url:` in `_config.yml` to `https://<username>.github.io`.

## Customising

- **Identity:** edit the `author:` block in `_config.yml`.
- **Profile photo:** `assets/img/profile.JPG`, a 4:5 portrait (600 × 750 is plenty).
- **CV PDF:** drop your CV at `assets/pdf/cv.pdf`.
- **Publications:** add entries to `_data/publications.yml`. The `authors`
  field accepts HTML, so wrap your name in `<span class='me'>…</span>` to
  highlight it.
- **Projects:** edit `_pages/projects.md` (plain HTML grid).
- **CV timeline:** edit `_pages/cv.md`.
- **Research write-ups:** add Markdown files to `_posts/` using
  `YYYY-MM-DD-slug.md`, then link one from its research entry with
  `page:` in `_data/publications.yml`.
- **Colours &amp; typography:** edit the CSS variables at the top of
  `assets/css/main.scss`.
- **Dark mode:** toggle is built in (◐ button in the links line under each page title); preference
  persists via `localStorage`.

## Optional niceties

- **MathJax / KaTeX:** add a `<script>` in `_includes/head.html` to
  render $\LaTeX$ in posts.
- **BibTeX export:** point `pub.bibtex` at an `.bib` file in
  `assets/bib/`.
- **Analytics:** set `goatcounter:` in `_config.yml` to your GoatCounter site
  code. It loads only in production builds; link clicks are sent by
  `assets/js/analytics.js`.

Have fun.
