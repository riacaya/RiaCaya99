# RiaCaya Website

Static multi-page website for RiaCaya (Realization Dreams), built for GitHub Pages / static hosting.

## Stack

- Plain HTML, CSS, and vanilla JavaScript
- No build step or package manager required
- Data-driven property listings via `sell/properties.json`

## Structure

```text
.
├── index.html                  # Home page
├── pages/                      # Static content pages
│   ├── about.html
│   ├── contact.html
│   ├── process.html
│   └── services.html
├── sell/                       # Property listing module
│   ├── index.html              # Listing grid + filters
│   ├── property.html           # Property detail (?id=...)
│   ├── properties.json         # Primary property data source
│   ├── properties.js           # Fallback for file:// preview
│   └── media/                  # Property images/media
├── css/
│   ├── main.css                # Shared styles
│   └── pages/
│       └── sell.css            # Sell-specific styles
├── js/
│   ├── i18n.js                 # EN/ID translations
│   ├── components.js           # Shared header/footer/WhatsApp injection
│   ├── main.js                 # Shared UI behavior (menu, language, quick chat)
│   └── sell.js                 # Property catalog/detail rendering
└── assets/
    └── icons/
```

## Development

Because the site uses `fetch()` for property data, run a local static server instead of opening files directly:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Editing Guide

- **Shared header/footer/WhatsApp button**: edit `js/components.js`. It is injected into pages via `<div data-component="..."></div>`.
- **Translations (EN/ID)**: edit `js/i18n.js`. Use `data-i18n` for text and `data-i18n-placeholder` for placeholders.
- **Shared behavior**: edit `js/main.js` (menu, language switching, quick WhatsApp chat).
- **Property listings**: update `sell/properties.json`. Keep `sell/properties.js` in sync if you need listings to work in `file://` preview.
- **Sell UI logic**: edit `js/sell.js`.
- **Styles**: shared styles go in `css/main.css`; sell-only styles go in `css/pages/sell.css`.

## Property Data Shape

Each item in `sell/properties.json` should include:

```json
{
  "id": "rc-001",
  "slug": "industrial-land-central-java",
  "title": "Industrial Land - Central Java",
  "category": "Industrial",
  "location": "Central Java, Indonesia",
  "area": 25000,
  "unit": "sqm",
  "price": "Contact for price",
  "status": "Available",
  "featured": true,
  "cover": "media/rc-001/cover.svg",
  "images": ["media/rc-001/cover.svg"],
  "description": "Short description.",
  "mapQuery": "Central Java, Indonesia",
  "inquiryWa": "6282338013610"
}
```
