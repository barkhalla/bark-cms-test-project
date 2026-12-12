# Bark CMS test project

A small React site (Vite) whose content is edited with Bark at `/admin`. Bark comes from its release tag (`github:barkhalla/bark-cms#v0.3.4` in package.json): to update, change the tag and run `npm install`.

```
src/content/          bark.config.yml + Markdown (Bark edits these)
src/content/public/   static files; Bark uploads images to public/media
src/content.js        reads them at build time; bodies → HTML → DOMPurify
src/App.jsx           the page
```

```bash
npm install
npm run dev      # the site, http://localhost:5174
npm run cms      # Bark locally, http://localhost:5173, no sign-in
npm run build    # dist/ = site, dist/admin = CMS (+ Netlify function)
```

Run both in two terminals. Locally "Edit in Bark" opens localhost:5173; deployed, it opens /admin.

On Netlify set `GITHUB_REPO`, `GITHUB_CONTENT_DIR=src/content`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `SESSION_SECRET`.
Each save in Bark is a commit, so Netlify rebuilds and the site shows the change.
