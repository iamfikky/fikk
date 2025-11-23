# LucenAI — Landing Page Demo

Small static demo of an AI landing page inspired by the provided image.

How to view

- Open `index.html` in your browser.
- Or from the project directory run a local server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Files

- `index.html` — page markup
- `styles.css` — styles
- `script.js` — small interaction

Customize

Change colors in `:root` inside `styles.css` or edit text directly in `index.html`.

React version

This workspace now contains a minimal Vite + React app in `src/`.

Run locally:

```bash
npm install
npm run dev
# open http://localhost:5173
```

Notes

- The original static `index.html` was converted to a React entrypoint. Styles moved to `src/styles.css`.
- If you prefer the static HTML, keep a backup before further changes.
