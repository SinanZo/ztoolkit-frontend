# ZToolKit – Vite + React

This is the official frontend for [ZToolKit.net](https://ztoolkit.net), a multilingual SaaS platform offering smart file utilities like Convertify, RemoveBG, MergePDF, OCR tools, and more — built for global users in 10+ languages.

---

## ⚙️ Tech Stack

- **Framework**: Vite + React
- **Styling**: TailwindCSS
- **Routing**: React Router
- **i18n**: `react-i18next` + `i18next-browser-languagedetector`
- **Deployment**: Vercel

---

## Project structure

- `src/` — application code
- `public/` — static assets
- `vite.config.js` — Vite configuration
- `tailwind.config.js` — styling configuration

## Local development

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
npm run preview
```

## Configuration and security

`VITE_API_BASE_URL` configures the frontend API endpoint. Vite exposes `VITE_*` variables to the browser; never put secrets in them. The tracked `.env` currently provides public frontend configuration and is intentionally preserved to avoid changing deployment behavior. Put machine-specific overrides in ignored `.env.local` files. Keep private API credentials on the backend.
