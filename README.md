# rogierfransen.com

Personal site of Rogier Fransen, built with Jekyll and hosted on GitHub Pages.

## Editing content

Most content lives in plain data files, so you rarely need to touch HTML:

| What | Where |
| --- | --- |
| Homepage: role, employer, tagline and the Plain English / SQL / Legalese intro | `index.md` |
| Recommendations | `_data/recommendations.yml` |
| Work experience | `_data/work.yml` |
| Education | `_data/education.yml` |
| Projects | `menu/projects.md` |
| Menu, email and social links | `_data/settings.yml` |

## Running locally

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000. The `github-pages` gem keeps the local build
identical to what GitHub Pages runs.

## Changing jobs

Update `role` and `employer` at the top of `index.md` (all three intro
versions use them) and add the new job at the top of `_data/work.yml`.

## Notes

- No cookies, analytics or third-party requests. The font (Proza Libre by
  Jasper de Waard, SIL OFL) is self-hosted in `assets/fonts`.
- Keep entries short and timeless: no client names or figures, so the site
  does not go out of date.
- Easter eggs live in `assets/js/eggs.js`. Open the browser console for hints.
