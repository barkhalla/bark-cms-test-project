import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	plugins: [react()],
	// Bark uploads images into src/content/public/media (bark.config.yml → media),
	// and the site serves that folder at /, so /media/eytran.png just works.
	publicDir: 'src/content/public',
	// The site always runs on 5174, so 5173 stays free for `npm run cms` (Bark).
	server: { port: 5174, strictPort: true }
});
