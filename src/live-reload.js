// Like Vercel's "new version" check: every save in Bark is a commit, Netlify
// rebuilds, and open pages reload themselves once the new deploy is live.
// Production only; in dev, Vite already reloads on its own.
const EVERY_MS = 20_000;

async function check() {
	try {
		const res = await fetch('/version.json', { cache: 'no-store' });
		if (!res.ok) return;
		const { id } = await res.json();
		if (id && id !== __BUILD_ID__) location.reload();
	} catch {
		// offline or mid-deploy: try again next time
	}
}

export function startLiveReload() {
	if (!import.meta.env.PROD) return;
	setInterval(() => document.visibilityState === 'visible' && check(), EVERY_MS);
	// Coming back to the tab checks right away
	document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check());
}
