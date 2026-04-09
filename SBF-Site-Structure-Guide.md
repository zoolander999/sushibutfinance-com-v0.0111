# SBF Official Site — Drop Guide

Live entry point: **`index.html`** (GitHub Pages serves the repo root). Everything below is where you **drop files** and later wire them in the page or JSON.

## Folder map

```
├── index.html
├── assets/
│   ├── audio/                    ← singles, previews, stems (MP3 / WAV / OGG)
│   ├── video/                    ← music videos, trailers, loops (MP4 / WEBM)
│   ├── icons/                    ← favicon sizes, app icons (PNG / ICO / SVG)
│   ├── brand-kit/                ← logo packs, PDF guidelines, font files (licensed), ZIP exports
│   └── images/
│       ├── album-art/            ← cover art (JPG / PNG / WEBP)
│       ├── artist-photos/        ← press, live, portraits
│       ├── promo-banners/        ← hero strips, ads, social crops
│       ├── blog/                  ← post headers & inline images for blog
│       ├── logos/                 ← wordmarks, marks, monochrome variants (SVG / PNG)
│       └── products/
│           ├── fashion/           ← apparel on-model / flat lay
│           ├── swag/              ← hats, bags, accessories
│           ├── fragrance/         ← bottles, packs, lifestyle
│           └── general/           ← anything for sale that doesn’t fit above
│
├── content/                       ← long-form copy (optional; can use JSON-only instead)
│   ├── blog/                      ← `.md` posts if you prefer files over CMS/JSON
│   ├── articles/                ← features, interviews, long reads
│   └── research/                 ← `.md` or `.pdf` drops before listing in JSON
│
├── data/                          ← what the site will **read** when you hook it up
│   ├── music/
│   │   ├── albums.json
│   │   └── tracks.json
│   ├── shop/
│   │   └── products.json
│   ├── blog/
│   │   └── posts.json
│   └── research/
│       └── reports.json
│
├── components/                    ← future: shared HTML snippets
├── styles/                        ← future: split CSS out of index.html
└── pages/                         ← future: extra HTML routes if you split the SPA
```

## Quick drops

| You have… | Put it here |
|-----------|-------------|
| Album covers | `assets/images/album-art/` |
| Song previews | `assets/audio/` |
| Music videos | `assets/video/` |
| Promo / hero banners | `assets/images/promo-banners/` |
| Blog images | `assets/images/blog/` |
| Fashion / swag / fragrance photos | `assets/images/products/fashion/` (etc.) |
| Random shop SKUs | `assets/images/products/general/` |
| Logo & brand kit | `assets/images/logos/` + `assets/brand-kit/` |
| Research PDFs | `content/research/` (and link from `data/research/reports.json` later) |

## JSON (when you connect the site)

- **Music:** edit `data/music/albums.json` + `data/music/tracks.json`; point `art` paths at `assets/images/album-art/…` and audio at `assets/audio/…`.
- **Shop:** edit `data/shop/products.json`; images under `assets/images/products/…`.
- **Blog:** edit `data/blog/posts.json` or add Markdown under `content/blog/`.
- **Research:** edit `data/research/reports.json`; files in `content/research/`.

## Color modes

- **Light:** cream / black / gold (default in `index.html`).
- **Drunk Tank Pink:** toggle in the nav.

Hook `index.html` up to these paths when you are ready; the folders are safe to fill now.
