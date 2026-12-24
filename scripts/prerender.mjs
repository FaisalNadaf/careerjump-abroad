/**
 * Last step of `npm run build`. Turns dist/index.html into one finished HTML
 * file per route (title, description, canonical, social tags, structured data
 * and page content), and writes 404.html, sitemap.xml and the Sitemap line in
 * robots.txt. Search engines can then read every page without JavaScript.
 *
 *   node scripts/prerender.mjs [outDir]
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const out = path.resolve(process.argv[2] ?? "dist");
const env = loadEnv("production", process.cwd(), "VITE_");
const site = (env.VITE_SITE_URL ?? "").trim().replace(/\/+$/, "");
const verification = (env.VITE_GOOGLE_SITE_VERIFICATION ?? "").trim();
if (site && !/^https?:\/\/[^/?#]+$/i.test(site)) {
	throw new Error(`VITE_SITE_URL "${site}" must be an origin like https://www.example.com`);
}
if (!site) console.warn("! VITE_SITE_URL is empty: no canonical links, structured data or sitemap.");

const { ROUTES, NOT_FOUND, render, shareImage, structuredData } = await import(
	pathToFileURL(path.resolve("node_modules/.prerender/entry-server.js")).href
);
const template = await readFile(path.join(out, "index.html"), "utf8");
const manifest = JSON.parse(await readFile(path.join(out, ".vite/manifest.json"), "utf8"));

const esc = (s) =>
	s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const DEFAULT_IMAGE = {
	path: "og-image.jpg",
	width: 1200,
	height: 630,
	alt: "CareerJump: international executive education, built for working professionals.",
};

function head(route) {
	const image = shareImage(route) ?? DEFAULT_IMAGE;
	const tags = [
		`<title>${esc(route.title)}</title>`,
		`<meta name="description" content="${esc(route.description)}" />`,
		`<meta name="robots" content="${route.noindex ? "noindex" : "index, follow, max-image-preview:large"}" />`,
	];
	if (route.path === "/" && verification) {
		tags.push(`<meta name="google-site-verification" content="${esc(verification)}" />`);
	}
	if (!route.noindex) {
		if (site) {
			tags.push(
				`<link rel="canonical" href="${site}${route.path}" />`,
				`<meta property="og:url" content="${site}${route.path}" />`,
			);
		}
		tags.push(
			`<meta property="og:type" content="${route.page === "Article" ? "article" : "website"}" />`,
			`<meta property="og:site_name" content="CareerJump" />`,
			`<meta property="og:locale" content="en_IN" />`,
			`<meta property="og:title" content="${esc(route.title)}" />`,
			`<meta property="og:description" content="${esc(route.description)}" />`,
			`<meta property="og:image" content="${site}/${image.path}" />`,
			`<meta property="og:image:width" content="${image.width}" />`,
			`<meta property="og:image:height" content="${image.height}" />`,
			`<meta property="og:image:alt" content="${esc(image.alt)}" />`,
			`<meta name="twitter:card" content="summary_large_image" />`,
		);
		// Data block, not executable script: the Content-Security-Policy does not apply to it.
		const data = site && structuredData(route, site);
		if (data) {
			tags.push(
				`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`,
			);
		}
	}
	// Load the page's own chunk, and the chunks it imports, alongside the main bundle.
	for (const file of chunks(`src/pages/${route.page}.tsx`)) {
		tags.push(`<link rel="modulepreload" crossorigin fetchpriority="low" href="/${file}" />`);
	}
	return tags.map((t) => `\t\t${t}`).join("\n");
}

/** Built files a page needs besides the main bundle. */
function chunks(key, seen = new Set()) {
	const entry = manifest[key];
	if (!entry || entry.isEntry || seen.has(entry.file)) return seen;
	seen.add(entry.file);
	for (const k of entry.imports ?? []) chunks(k, seen);
	return seen;
}

/** Replace exactly one marker; a silent miss would ship a broken page. */
function swap(html, pattern, value) {
	if (!pattern.test(html)) throw new Error(`Template marker not found: ${pattern}`);
	return html.replace(pattern, () => value);
}

async function page(route) {
	let html = swap(template, /[ \t]*<!-- seo:start[\s\S]*?<!-- seo:end -->/, head(route));
	// The page is readable without the app, so its text, fonts and photos download first.
	html = swap(html, /<script type="module"/, '<script type="module" fetchpriority="low"');
	html = swap(html, /<div id="root"><\/div>/, `<div id="root">${await render(route)}</div>`);
	return route.path === "/"
		? html.replace(/[ \t]*<!-- home:(start|end)[^>]*-->\n?/g, "")
		: html.replace(/[ \t]*<!-- home:start[\s\S]*?<!-- home:end -->\n?/g, "");
}

for (const route of ROUTES) {
	const dir = path.join(out, route.path);
	await mkdir(dir, { recursive: true });
	await writeFile(path.join(dir, "index.html"), await page(route));
}
await writeFile(path.join(out, "404.html"), await page(NOT_FOUND));

if (site) {
	const urls = ROUTES.filter((r) => !r.noindex).map(
		(r) => `\t<url><loc>${site}${r.path}</loc><lastmod>${r.updated}</lastmod></url>`,
	);
	await writeFile(
		path.join(out, "sitemap.xml"),
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
	);
	const robots = path.join(out, "robots.txt");
	const rules = (await readFile(robots, "utf8")).replace(/\n*Sitemap:.*\n?/g, "").trimEnd();
	await writeFile(robots, `${rules}\n\nSitemap: ${site}/sitemap.xml\n`);
}
await rm(path.join(out, ".vite"), { recursive: true, force: true });
console.log(`✓ Prerendered ${ROUTES.length} pages and 404.html`);
