import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site always runs on 5174, so 5173 stays free for `npm run cms` (Bark).
export default defineConfig({
	plugins: [react()],
	server: { port: 5174, strictPort: true }
});
