# RiaCaya - Realization Dreams

Static website for RiaCaya, built for GitHub Pages.

## Structure

```text
.
├── index.html              # Main landing page (refactored baseline)
├── css/
│   ├── main.css            # Shared styles
│   └── pages/
│       └── sell.css
├── js/
│   ├── i18n.js             # EN/ID translations
│   ├── main.js             # Shared UI behavior
│   └── sell.js             # Sell catalog/detail rendering
├── sell/
│   ├── index.html          # Property catalog
│   ├── property.html       # Property detail (?id=rc-001)
│   ├── properties.json     # Property data source
│   └── media/              # Property images by ID
├── chat/
│   └── index.html          # Chat page
├── assets/
│   ├── images/
│   └── icons/
└── RiaCaya99.html          # Original baseline (reference)
```

## Add a property

1. Add images in `sell/media/<id>/`.
2. Add an entry in `sell/properties.json`.
3. Update `sell/properties.js` with the same data if you want Sell to also work when opened directly via `file://`.
4. Commit and push - the catalog updates automatically.

## Contact

Use the Contact section on the home page for WhatsApp/email inquiries. WhatsApp is the fastest channel.

## Local preview

Use a local static server (fetch will not work reliably from `file://`):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.
