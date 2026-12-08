import { posts, characters } from './content.js';

// Deployed, Bark answers /admin on this same site. Locally it's its own server (npm run cms).
const BARK_URL = import.meta.env.DEV ? 'http://localhost:5173' : '/admin';

// Layout "A · Harbour Press": editorial, black and white in Lora, like Bark itself.
export default function App() {
	const [latest] = posts;
	return (
		<div className="page">
			<header className="masthead">
				<a className="brand" href="/">
					Barkhalla Studios
				</a>
				<nav aria-label="Site">
					<a href="#news">News</a>
					<a href="#characters">Characters</a>
					<a href={BARK_URL}>Edit in Bark</a>
				</nav>
			</header>

			<main>
				{latest && (
					<section className="lead" aria-labelledby="lead-title">
						<p className="kicker">
							Latest · <time>{String(latest.date)}</time>
							{latest.game && <> · {latest.game}</>}
						</p>
						<h1 id="lead-title">{latest.title}</h1>
						<div className="lead-foot">
							<div className="lead-body" dangerouslySetInnerHTML={{ __html: latest.html }} />
							{latest.platforms?.length > 0 && <p className="meta">On {latest.platforms.join(' · ')}</p>}
						</div>
					</section>
				)}

				<div className="columns">
					<section id="news" className="news" aria-labelledby="news-title">
						<h2 id="news-title" className="label">
							News
						</h2>
						{posts.map((p) => (
							<article key={p.slug} className="post">
								<time>{String(p.date)}</time>
								<div>
									<h3>{p.title}</h3>
									<div className="body" dangerouslySetInnerHTML={{ __html: p.html }} />
									{(p.game || p.platforms?.length > 0) && (
										<p className="meta">{[p.game, p.platforms?.join(', ')].filter(Boolean).join(' · ')}</p>
									)}
								</div>
							</article>
						))}
					</section>

					<aside id="characters" className="characters" aria-labelledby="characters-title">
						<h2 id="characters-title" className="label">
							Characters
						</h2>
						{characters.map((c) => (
							<figure key={c.slug} className="character">
								{c.image && <img src={c.image} alt={c.title} width="280" height="280" />}
								<figcaption>
									<p className="name">{c.title}</p>
									{(c.role || c.origin) && <p className="role">{[c.role, c.origin].filter(Boolean).join(' · ')}</p>}
									<div className="story" dangerouslySetInnerHTML={{ __html: c.html }} />
								</figcaption>
							</figure>
						))}
					</aside>
				</div>
			</main>

			<footer className="footer">
				<span>Barkhalla Studios · Hamburg</span>
				<a href={BARK_URL}>Edit in Bark</a>
			</footer>
		</div>
	);
}
