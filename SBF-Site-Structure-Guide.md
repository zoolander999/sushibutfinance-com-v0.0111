# SBF Official Site — Drop Guide

## 🗂️ File Structure

```
sbf-site/
├── assets/
│   ├── images/
│   │   ├── album-art/        ← Drop album covers here (JPG/PNG/WEBP)
│   │   ├── artist-photos/    ← Press shots, live photos
│   │   ├── blog/             ← Blog post header images
│   │   └── products/         ← Product photos (clothes, merch, fragrance)
│   ├── audio/                ← Song previews / singles (MP3/WAV/OGG)
│   ├── video/                ← Music videos, trailers (MP4/WEBM)
│   └── icons/                ← Favicon, logo variants (SVG/PNG/ICO)
│
├── data/
│   ├── music/                ← albums.json, tracks.json
│   ├── shop/                 ← products.json (clothes, fragrance, swag)
│   ├── blog/                 ← posts.json or individual post .md files
│   └── research/             ← research-reports.json or .md files
│
├── pages/
│   ├── index.html            ← Homepage (main site)
│   ├── music.html            ← Music / Albums page
│   ├── shop.html             ← Shop (merch, clothes, fragrance)
│   ├── blog.html             ← Blog / Articles
│   └── research.html         ← Research Reports page
│
├── components/               ← Reusable HTML/JS snippets
│   ├── nav.html
│   ├── product-card.html
│   ├── album-card.html
│   └── blog-card.html
│
├── styles/
│   ├── main.css              ← Global styles + CSS variables
│   ├── light.css             ← Light mode overrides
│   └── pink.css              ← Drunk Tank Pink mode overrides
│
└── index.html                ← Entry point (same as pages/index.html)
```

## 🎵 How to Drop New Music
1. Add album art → `assets/images/album-art/album-name.jpg`
2. Add audio previews → `assets/audio/track-name.mp3`
3. Update `data/music/albums.json` with new album entry

## 👕 How to Add New Products
1. Add product photos → `assets/images/products/product-name.jpg`
2. Update `data/shop/products.json` with new product entry

## 📝 How to Publish a Blog Post
1. Add header image → `assets/images/blog/post-slug.jpg`
2. Add post to `data/blog/posts.json` OR create `data/blog/post-slug.md`

## 📊 How to Drop Research Reports
1. Add to `data/research/research-reports.json`

## 🎨 Color Modes
- Light Mode: clean white/cream with black and gold
- Drunk Tank Pink: hot institutional pink with black and white

Toggle via the mode button in the nav.
