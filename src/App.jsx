import { posts, characters } from './content.js';

// Deployed, Bark answers /admin on this same site. Locally it's its own server (npm run cms).
const BARK_URL = import.meta.env.DEV ? 'http://localhost:5173' : '/admin';

const page = { fontFamily: 'Georgia, serif', maxWidth: '40rem', margin: '3rem auto', padding: '0 1rem' };

export default function App() {
	return (
		<main style={page}>
			<h1>Barkhalla Studios</h1>

			<h2>News</h2>
			{posts.map((p) => (
				<article key={p.slug}>
					<h3>{p.title}</h3>
					<p>
						<time>{String(p.date)}</time>
						{p.game && <> · {p.game}</>}
						{p.platforms?.length > 0 && <> · {p.platforms.join(', ')}</>}
					</p>
					<div dangerouslySetInnerHTML={{ __html: p.html }} />
				</article>
			))}

			<h2>Characters</h2>
			{characters.map((c) => (
				<section key={c.slug}>
					<h3>
						{c.title} {c.role && <small>— {c.role}</small>}
					</h3>
					{c.image && <img src={c.image} alt={c.title} width="128" height="128" style={{ imageRendering: 'pixelated' }} />}
					<div dangerouslySetInnerHTML={{ __html: c.html }} />
				</section>
			))}

			<p>
				<a href={BARK_URL}>Edit in Bark</a>
			</p>
		</main>
	);
}
