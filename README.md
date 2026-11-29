# RiaCaya - Realization Dreams

Static website for RiaCaya, built for GitHub Pages.

## Structure

```text
.
├── index.html              # Main landing page (refactored baseline)
├── css/
│   ├── main.css            # Shared styles
│   └── pages/
│       ├── sell.css
│       └── chat.css
├── js/
│   ├── i18n.js             # EN/ID translations
│   ├── main.js             # Shared UI behavior
│   ├── sell.js             # Sell catalog/detail rendering
│   └── chat/
│       ├── signaling.js    # Signaling adapter (configure for real chat)
│       ├── webrtc.js       # WebRTC peer/data channel helper
│       └── ui.js           # Chat UI and WhatsApp fallback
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

## Chat / WebRTC

GitHub Pages is static, so WebRTC needs external signaling. The chat UI is ready with a fallback:

- Configure `js/chat/signaling.js` with Supabase Realtime, Firebase, or a WebSocket server.
- Add STUN/TURN credentials in `js/chat/webrtc.js` if needed.
- Keep owner authentication on the signaling/backend side.
- Do not put secrets in client-side JS.

Until signaling is configured, chat falls back to WhatsApp.

## Local preview

Use a local static server (fetch will not work reliably from `file://`):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.
