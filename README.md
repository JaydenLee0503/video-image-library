# Retro Stack — asset library

Static front end for a browsable library of generated images and video clips.
No backend: everything reads from a local mock file with a typed shape a real
API can drop into later.

React 19 · TypeScript (strict) · Vite · Tailwind v4 (CSS-first `@theme`) ·
React Router. No component library — every element is hand-built.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build
npm run lint
```

### Why the npm scripts look odd

This project lives on a Windows drive mounted into WSL (`/mnt/d`, 9p drvfs),
which rejects `symlink()`. npm cannot build `node_modules/.bin` there, so
installs run with `bin-links=false` (pinned in `.npmrc`) and the scripts call
package entrypoints directly (`node node_modules/vite/bin/vite.js`). On a normal
filesystem you can delete `.npmrc` and restore the usual `vite` / `tsc` scripts.

## Structure

```
src/
  components/
    layout/    Header, Footer, NotebookPage, PixelMark
    gallery/   AssetGrid, AssetCard, FilterBar, SearchField, SortSelect, TagChip
    asset/     AssetView, VideoPlayer, MetaTable, PromptBlock, Lightbox
    upload/    DropZone, UploadForm, ProgressBar
    ui/        Button, Sticker, Tape, Modal, Badge, EmptyState, DownloadButton
  data/assets.ts          24 placeholder assets
  lib/assets.ts           the only read path into the library
  types/asset.ts
  pages/                  Gallery, AssetDetailPage, Upload, About, NotFound
  index.css               design tokens, paper texture, component layer
```

## Swapping in a real backend

`src/lib/assets.ts` is the single point every screen reads through —
`getAssets`, `getAssetById`, `getAllTags`, `getTagsByFrequency`,
`filterAssets`. Turning these into `fetch` calls returning the same shapes is
the whole migration.

Two things to know when real assets arrive:

- **Downloads.** `<a download>` only saves when the file is same-origin (or
  served with permissive CORS). The placeholders are third-party URLs, so the
  browser opens them in a tab instead. Serving the library from your own origin
  makes the existing markup save to disk with no code change.
- **Placeholder URLs.** picsum links are seeded (`/seed/<id>/<w>/<h>`) so the
  stored width and height stay accurate and the grid does not reflow on reload.
  Videos point at Google's public sample bucket.

## Notes on the build

- Filter, tag, search and sort state live in the URL, so any view is shareable.
- The grid uses measured row spans rather than CSS columns: columns fill
  top-to-bottom per column, which would scramble the sort order left to right.
- Motion is guarded by `prefers-reduced-motion`; hover-to-play video is also
  gated behind `(hover: hover)` so it does not misfire on touch.
