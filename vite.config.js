import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// One id per deploy. Netlify sets DEPLOY_ID during its builds.
const BUILD_ID = process.env.DEPLOY_ID || process.env.COMMIT_REF || `local-${Date.now()}`;

export default defineConfig({
	plugins: [
		react(),
		// Writes dist/version.json, so open pages can notice a newer deploy (src/live-reload.js).
		{
			name: 'build-id',
			apply: 'build',
			generateBundle() {
				this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ id: BUILD_ID }) });
			}
		}
	],
	define: { __BUILD_ID__: JSON.stringify(BUILD_ID) },
	// Bark uploads images into src/content/public/media (bark.config.yml → media),
	// and the site serves that folder at /, so /media/eytran.png just works.
	publicDir: 'src/content/public',
	// The site always runs on 5174, so 5173 stays free for `npm run cms` (Bark).
	server: { port: 5174, strictPort: true }
});
