# rising-high.nl

Website of [Rising High](https://rising-high.nl), the international ultimate frisbee tournament organised by Force Elektro (TU Delft) in Delft every Pentecost weekend.

It is a static [Jekyll](https://jekyllrb.com) site, built and hosted by GitHub Pages.

## Editing and deploying

Push to `main` (or edit a file on github.com and commit it there). GitHub Pages rebuilds the site within a minute or two; see the Actions tab if a build fails.

## Layout

- Each page is a top-level `.html` file; the file name is the URL (`HAT.html` is `/HAT`, URLs are case-sensitive). Front matter sets:
  - `title`, `description` (search engines);
  - `nav`: which top menu item is highlighted (`id` in `_data/nav.yml`);
  - `header_title`, `header_image`: the text and photo at the top (`header_image: Media` uses the CSS class `headerImgSrcMedia` in `CSS/StyleSheet.css`);
  - `scripts`: extra scripts from `JavaScript/` to load.
- `_layouts/default.html`: the `<head>`. `_includes/`: header, menu (`nav.html`, `sidenav.html`, filled from `_data/nav.yml`), footer, the "Stay in touch" sidebar (`mainright.html`) and one results table per edition (`results/<year>.html`).
- Link to pages and files as `{{ site.baseurl }}/HAT` and `{{ site.baseurl }}/Images/...`, so links work both at `https://force-elektro.github.io/rising-high/` and at `https://rising-high.nl/`.
- `_archive/2026.php`: the 2026 edition page (registration, timeline, fees, prize pool, logistics), not published. Copy its blocks into `2027.html` when registration opens.

## Local preview

```
bundle config set --local path vendor/bundle && bundle install   # once
bundle exec jekyll serve
```

Then open http://localhost:4000/. Check links with `bundle exec htmlproofer _site --disable-external --no-enforce-https`.

## Yearly checklist

- `2027.html`: rename to the new year (and update `_data/nav.yml`, the links in `index.html` and `404.html`), with the new dates, registration links, fees and timeline.
- `index.html`: description, home logo (`Images/RH27WebsiteLogoExported.png`), edition number ("Rising High XVI"), registration buttons (commented out until registration opens).
- `JavaScript/Countdown.js`: start date and time of the tournament.
- Header photo of the edition page: `.headerImgSrc2027` in `CSS/StyleSheet.css`.
- After the tournament: add `_includes/results/<year>.html` (copy the previous year) and include it at the top of the list in `Results.html`; update the "LIVE Results" link there.
- `volunteer.html`, `HAT.html`: check times, links and tasks.
