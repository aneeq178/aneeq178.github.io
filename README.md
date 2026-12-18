# Aneeq Ahmed — portfolio site

Plain HTML, CSS and JS. No build step, so it deploys as-is to GitHub Pages or Vercel.
Layout follows raffay6671.github.io: hero, marquee, about + stats, experience,
featured product blocks, selected-work grid, stack, education, contact. Dark/light toggle.

```
index.html     layout and fixed text (hero, about, experience, education, contact)
site.js        name, photo, open-to-work badge, contact links (empty = hidden)
projects.js    ALL projects: featured blocks + selected-work cards
main.js        renders everything, gallery lightbox, theme, menu
styles.css     design (colours at the top: --accent / --grad)
images/        qlu-*/ = QLU.ai team work, projects/ = Bella, Rayyan, Swappin
serve.mjs      local preview only: `node serve.mjs` -> http://127.0.0.1:5173
```

## Add a project

1. Put images in `images/projects/` (first image = cover).
2. In `projects.js`, copy a block and change the fields (the comment at the top lists them).
   `featured: true` makes a big full-width block; otherwise it is a card under "Selected work".
   Phone screenshots: add `layout: "phones"`. No images: `images: []`.
   `hidden: true` hides a project without deleting it.
3. Refresh the page.

## Before going live

- Fill in `site.js`: email, GitHub, LinkedIn, résumé file, and optionally a photo.
  Until then the hero icons and contact buttons are hidden.
