// Reads the Markdown files Bark edits. Vite inlines them at build time,
// so every save in Bark (a commit) → Netlify rebuild → new content on the site.
import { parse } from 'yaml';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

const files = import.meta.glob('./content/*/*.md', { query: '?raw', import: 'default', eager: true });

function entry(path, text) {
	const [, yaml = '', body = text] = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) ?? [];
	return {
		slug: path.split('/').pop().slice(0, -3),
		...parse(yaml),
		// Editors write the body, so treat it as untrusted: Markdown → HTML → sanitized.
		html: DOMPurify.sanitize(marked.parse(body))
	};
}

function collection(folder) {
	return Object.entries(files)
		.filter(([path]) => path.startsWith(`./content/${folder}/`))
		.map(([path, text]) => entry(path, text));
}

export const posts = collection('posts')
	.filter((p) => !p.draft)
	.sort((a, b) => String(b.date).localeCompare(String(a.date)));

export const characters = collection('characters');
