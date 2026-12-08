import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { startLiveReload } from './live-reload.js';

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<App />
	</StrictMode>
);

startLiveReload();
