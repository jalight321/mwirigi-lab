# Lab website

A small, fast static site built with [Astro](https://astro.build).

## Editing content

Almost everything you'll want to change lives in **`src/site.config.ts`** —
lab name, tagline, the about text, and the highlight cards. Just edit the text
between the quotes and save.

## Running it locally

```powershell
npm install        # first time only
npm run dev        # starts a live preview at http://localhost:4321
```

The site reloads automatically as you edit. Press `Ctrl+C` to stop.

## Building for deployment

```powershell
npm run build      # outputs a static site into dist/
npm run preview    # preview the built site locally
```

The `dist/` folder is the whole website — it can be uploaded to any static host
(GitHub Pages, university web space, Netlify, etc.). We'll wire up hosting when
you're ready.

## Adding pages later

Create a new file in `src/pages/` (e.g. `research.astro`), reuse the `Base`
layout like `index.astro` does, and add a link in `src/layouts/Base.astro`.
```
