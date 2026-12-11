# Sudarshan Khadka — Personal Website

A quiet, typographic, **multi-page** personal site (inspired by mrinanksharma.net / nabeelqu.co): a top nav, each section its own page, one narrow column, all sans, minimal chrome. Built to double as a job-search site — the Work page is substantive, and there's a résumé link + an "open to work" signal.

## 🌐 Live site

**https://sudarshankhadka132-art.github.io/** — hosted free on GitHub Pages, auto-deployed from the `main` branch.

## ✏️ How to update it (once live) — the easy way

Everything you'd change lives in **`js/content.js`**. To edit it without any tools:

1. Go to the repo on **github.com** → open `js/content.js`.
2. Click the **pencil** (Edit) icon, make your change.
3. Click **Commit changes** (keep the defaults).
4. Wait ~1–2 minutes — GitHub rebuilds and your change is live.

That's it — no terminal, no local files. (Prefer working locally? Edit the files on your Mac and run `git push`; it deploys the same way.)

### Preview changes locally before publishing
Run the included no-cache dev server, then open http://localhost:4173 :
```
python3 serve.py
```

## Pages

| Nav label            | File              | What it holds                          |
|----------------------|-------------------|----------------------------------------|
| Su                   | `index.html`      | Home: portrait, intro, "open to work"  |
| Output from a Cubicle| `work.html`       | Professional experience (expandable)   |
| AI                   | `ai.html`         | AI side projects                       |
| Meditation           | `meditation.html` | Meditation practice / notes            |
| Writing              | `writing.html`    | Essays + Substack                      |
| Contact              | `contact.html`    | Links + résumé                         |

## How to update the site

**Edit one file: [`js/content.js`](js/content.js).** All the words for every page live there. No HTML/CSS needed. Anything marked `// ✎ EDIT ME` is a placeholder waiting for your real content.

- **Home (Su)** → `name`, `tagline`, `intro` paragraphs, `status` (set `openToWork: false` to hide the status line), `portrait`.
- **Work** → `workIntro` + the `work` array (period, company, role, blurb, highlights[] — highlights show when a role is clicked open).
- **AI** → `aiIntro` + `projects` (name, meta, description, optional href).
- **Meditation** → `meditationIntro` paragraphs (+ optional `meditationNotes`).
- **Writing** → `writingIntro` + `writing` (date, title, href) + `writingCta`.
- **Contact** → `contactIntro`, `links`, `resume`.
- **Rename / reorder / add a page** → edit the `nav` array. To add a page: copy any `*.html` file, change `<body data-page="…">` + `<title>`, add a `nav` entry, and add a matching renderer in `js/main.js`.

## Your photo

Drop a portrait at **`assets/images/portrait.jpg`** (that exact path). Until it's there, the home page shows a placeholder box naming the file. To change size/shape, edit `.portrait` in `styles.css`.

## Résumé

`resume.href` points at `SudarshanKhadka_Resume_Latest.pdf` in the project root. Replace that file (keep the name) or update the field.

## Running locally

```sh
python3 -m http.server 4173
```
Then open http://localhost:4173.

> Asset links carry a `?v=` tag (e.g. `styles.css?v=4`) so browsers don't serve a stale cached copy after edits. Bump the number in the `.html` files if a change doesn't show up.

## Structure

```
index.html / work.html / ai.html /
meditation.html / writing.html / contact.html   page shells (nav + empty container)
css/styles.css     all styling — colours/fonts/spacing in :root at the top
js/content.js      ← ALL content lives here
js/main.js         builds the nav + renders the current page; theme; expandable rows
assets/images/     photos (portrait.jpg for the home page)
```

## Design system

- **Type:** one family everywhere — system sans (SF Pro / Inter).
- **Palette:** near-white `#faf9f7`, ink `#1b1a18`, muted greys, one warm accent `#a24b2e`. Change in `:root`.
- **Dark mode:** follows system, with a small toggle in the nav, persisted in `localStorage`.
- **Motion:** gentle staggered fade-in + expandable work rows; respects `prefers-reduced-motion`.

## Parked (in content.js, not shown)

`reading` (book recommendations) is kept in `content.js` but not on any page yet — say the word and it becomes its own page or joins Writing. The earlier Principles / Story sections were dropped.
