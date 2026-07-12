# Stone, Soil & Silver — How Earth Built Two Empires

A **two-week Earth science unit for grades 5–6** (Idaho Content Standards) that leads directly into an ancient Greece & Rome history unit — plus this **interactive classroom website** for teaching it.

**Big idea:** plate tectonics, the rock cycle, and volcanoes put marble, silver, clay, and super-fertile soil around the Mediterranean millions of years before humans arrived. Week 1 teaches how the treasure got there (anchored in Idaho standard **MS-ESS-3.1**, the uneven distribution of Earth's resources); Week 2 teaches what Greece and Rome did with it, handing off to the social studies standards for World History & Civilizations (6-9.WH).

## What's on the site

The site is split into **student pages** (visual, minimal text — built to project) and **teacher pages** (all the words: plans, printables, standards, talk-track).

| Page | Audience | What it does |
|---|---|---|
| `index.html` | students | Driving question + four big tool tiles |
| `map.html` | students | **Interactive Mediterranean map** on real Natural Earth coastlines: 23 clickable sites, category/civilization filters, plate-boundary overlay, guided Greek/Roman tours. Deep links: `map.html?site=laurion&overlay=1` |
| `geology.html` | students | 5-step plate-collision diagram, clickable rock cycle, deep-time "football field" with a last-4,000-years zoom lens, volcano cards. Deep link: `geology.html?step=3` |
| `empires.html` | students | Predict-then-reveal resource chains, emoji compare table, three "what if?" cards |
| `quiz.html` | students | "Resource Rush!" 4×5 team review game |
| `unit-plan.html` | teacher | Ten full lesson plans + **Teacher Corner** (discussion bank, game house rules, projector tips, the hand-off to history) — printable |
| `activities.html` | teacher | All printables: pre/post test, checkpoint quiz, 4 lab sheets, CER organizers, performance task + rubric, exit tickets, Frayer vocab, answer keys |
| `standards.html` | teacher | Verbatim Idaho standards alignment (Science 2022 + Social Studies 6-9.WH) with sources |

Everything is plain HTML/CSS/JS — no build step, no external requests at runtime, works offline once loaded, and prints cleanly. The coastline in `js/med-land.js` is generated from [Natural Earth](https://www.naturalearthdata.com/) 50m land data (public domain), clipped and simplified.

## Run it locally

Open `index.html` in any browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Host it on GitHub Pages

1. Push this folder to a GitHub repository.
2. On GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / root**.
3. Your site appears at `https://<username>.github.io/<repo-name>/` within a minute or two.

## Classroom notes

- Designed for projectors: large text, click-to-reveal interactives, light high-contrast theme.
- The map and diagrams are **simplified teaching illustrations** — schematic, not to scale.
- Suggested block: ~50 minutes/lesson; trim the "Elaborate" step for 45, extend labs for 60.
- Map marker colors are a colorblind-checked palette, and every category is also labeled with an icon and text.

## Sources

- [Idaho Content Standards for Science (2022)](https://www.sde.idaho.gov/wp-content/uploads/2025/09/Idaho-K-12-State-Standards-for-Science.pdf) — Idaho State Department of Education
- [Idaho Content Standards, K-12 Social Studies (posted May 2025)](https://boardofed.idaho.gov/wp-content/uploads/2025/05/Social-Studies-Content-standards-to-Webpage-5.29.2025.pdf) — Idaho State Board of Education
- Historical/geological content simplified for grades 5–6; legends (e.g., the "salary from salt" etymology) are flagged as such in-text.
