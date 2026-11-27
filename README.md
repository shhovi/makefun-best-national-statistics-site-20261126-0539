[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/shhovi/makefun-best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/shhovi/makefun-best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# Indonesia in Numbers — National Statistics

A static national statistics site for Indonesia: the figures a visitor comes
for — population, economic growth, unemployment, poverty, life expectancy,
education and digital access — each with its source, year, chart, data table
and a plain-language definition. The site also has a searchable indicator
explorer, a regions page breaking the population down by island group, and a
methods page explaining how every figure was chosen and rounded.

Everything runs from the files in `app/` with no network requests and no
build step. The source is split by job: `app/data.js` holds every figure with
its source, `app/charts.js` draws the SVG charts, `app/app.js` routes the
pages and wires the controls, and `app/style.css` lays the site out for
desktop and phone.

## Run it

Serve the `app/` folder with any static server, then open the page:

```sh
python3 -m http.server 8080 --directory app
```

To produce the submission output (the site, the screenshots and
`dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` needs Node 22.18 or later and uses only the standard library plus
the vendored make.fun dossier library in `vendor/`. The screenshots in
`screenshots/` are renders of this site in a browser: the overview, an
indicator page, the regions page and a phone-sized view.
