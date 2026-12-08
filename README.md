# Bark CMS test project

A small React site (Vite) whose content is edited with Bark at `/admin`.

```
src/content/          bark.config.yml + Markdown (Bark edits these)
src/content.js        reads them at build time; bodies → HTML → DOMPurify
src/App.jsx           the page
vendor/               Bark 0.1.0 packed with npm pack (bark-cms is private)
```

```bash
npm install
npm run dev      # the site, http://localhost:5173
npm run cms      # Bark locally, no sign-in
npm run build    # dist/ = site, dist/admin = CMS (+ Netlify function)
```

On Netlify set `GITHUB_REPO`, `GITHUB_CONTENT_DIR=src/content`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `SESSION_SECRET`.
Each save in Bark is a commit, so Netlify rebuilds and the site shows the change.
