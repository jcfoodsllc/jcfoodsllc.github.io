# Vivi × MD — Rockland, MA

Static single-page React site for the Vivi Bubble Tea × MD Fried Chicken
double-franchise restaurant in Rockland, Massachusetts.

Design vibe follows big-jerk.com: one long-scroll page, chunky poster type,
a scrolling promo marquee, big "family" cards, and huge navigable sections.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Section map

`Hero` → `Menu` (#menu) → `Family` (#family) → `Visit` (#visit) → `Order` (#order) → `Footer`

## Placeholders to replace before launch

- [ ] Order Now link (`src/components/Order.jsx` + nav)
- [ ] Real storefront photo (`src/components/Visit.jsx`)
- [ ] Street address (Visit + Footer)
- [ ] Final phone / email
- [ ] Final menu items & prices (`src/data/menu.js`) — draft is based on
      publicly available franchise material only
- [ ] Real promo list (`promos` in `src/data/menu.js`)
- [ ] Family card copy/names (`src/components/Family.jsx`)

## Notes

- Menu board photos live in `public/assets/` (copied from the folder's JPGs;
  originals untouched at project root).
- Google Map embeds Rockland, MA until the exact address is set.
- Web search/fetch was unavailable while drafting, so no online franchise
  imagery was embedded — visuals are original CSS art + the local photos.