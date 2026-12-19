# Digital Gardeners gallery

A visual selection from [Maggie Appleton’s directory](https://github.com/MaggieAppleton/digital-gardeners) with additional gardens curated by Kris Yotam. The original site and directory remain at the repository root.

## Build

Use Node.js 24 and npm from this directory.

```sh
npm ci
npm run build
```

The static site is written to `dist/`. For Vercel, set the project root to `gallery/` and use the Astro preset.

## Add a garden

Add its name, URL, and unique ID to [src/gardens.json](src/gardens.json) in display order. Save a portrait screenshot in `public/screenshots/<id>.webp`. The first collection uses a 900 × 1180 browser viewport resized to 720 × 944. Check the destination and preview before publishing.

The original MIT license is in [LICENSE](../LICENSE). The pictured websites belong to their respective owners. Inter is distributed under the [SIL Open Font License](public/Inter-LICENSE.txt).
