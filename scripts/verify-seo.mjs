import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const SITE_URL = "https://synthidclear.com";
const MAX_TITLE_CHARS = 62;
const MAX_DESC_CHARS = 160;

const HTML_ENTITIES = {
	"&amp;": "&",
	"&lt;": "<",
	"&gt;": ">",
	"&quot;": '"',
	"&#39;": "'",
	"&apos;": "'",
};

function decodeHtmlEntities(input) {
	return input.replace(
		/&(?:amp|lt|gt|quot|#39|apos);/g,
		(entity) => HTML_ENTITIES[entity] ?? entity,
	);
}

function main() {
	const rootDir = process.cwd();
	const routesDir = resolve(rootDir, "src/routes");
	const distClient = resolve(rootDir, "dist/client");
	const sitemapPath = resolve(rootDir, "public/sitemap.xml");
	const llmsPath = resolve(distClient, "llms.txt");

	const errors = [];

	if (!existsSync(distClient)) {
		console.error("dist/client not found. Run `pnpm run build` first.");
		process.exit(1);
	}

	if (!existsSync(llmsPath) || readFileSync(llmsPath, "utf8").trim().length < 100) {
		errors.push("dist/client/llms.txt is missing or empty.");
	}

	const routeFiles = readdirSync(routesDir)
		.filter((file) => file.endsWith(".tsx") && file !== "__root.tsx")
		.sort();

	const validPaths = new Set(
		routeFiles.map((file) => {
			const slug = file.replace(/\.tsx$/, "");
			return slug === "index" ? "/" : `/${slug}`;
		}),
	);

	// 1. Sitemap 1:1 parity
	const sitemapXml = readFileSync(sitemapPath, "utf8");
	const sitemapPaths = new Set(
		Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => {
			const loc = m[1].trim();
			let parsed;
			try {
				parsed = new URL(loc);
			} catch {
				errors.push(`Sitemap URL is invalid: ${loc}`);
				return loc;
			}
			if (parsed.origin !== SITE_URL) {
				errors.push(`Sitemap URL has unexpected origin: ${loc}`);
				return loc;
			}
			return parsed.pathname || "/";
		}),
	);

	for (const path of validPaths) {
		if (!sitemapPaths.has(path)) {
			errors.push(`Route missing from public/sitemap.xml: ${path}`);
		}
	}
	for (const path of sitemapPaths) {
		if (!validPaths.has(path)) {
			errors.push(`Sitemap entry has no matching route: ${path}`);
		}
	}

	// 2. Per-route prerendered HTML checks
	let jsonLdCount = 0;
	for (const file of routeFiles) {
		const slug = file.replace(/\.tsx$/, "");
		const routePath = slug === "index" ? "/" : `/${slug}`;
		const htmlPath =
			slug === "index"
				? resolve(distClient, "index.html")
				: resolve(distClient, slug, "index.html");

		if (!existsSync(htmlPath)) {
			errors.push(`${routePath}: prerendered HTML missing at ${htmlPath}`);
			continue;
		}

		const html = readFileSync(htmlPath, "utf8");

		// Title
		const titleMatch = html.match(/<title>([^<]+)<\/title>/);
		if (!titleMatch) {
			errors.push(`${routePath}: missing <title>`);
		} else {
			const title = decodeHtmlEntities(titleMatch[1].trim());
			if (title.length > MAX_TITLE_CHARS) {
				errors.push(
					`${routePath}: title too long (${title.length} > ${MAX_TITLE_CHARS}): "${title}"`,
				);
			}
		}

		// Meta description
		const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
		if (!descMatch) {
			errors.push(`${routePath}: missing meta description`);
		} else {
			const desc = decodeHtmlEntities(descMatch[1].trim());
			if (desc.length > MAX_DESC_CHARS) {
				errors.push(
					`${routePath}: description too long (${desc.length} > ${MAX_DESC_CHARS}): "${desc}"`,
				);
			}
		}

		// Canonical URL
		const expectedCanonical = `${SITE_URL}${routePath}`;
		const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
		if (!canonicalMatch || canonicalMatch[1] !== expectedCanonical) {
			errors.push(
				`${routePath}: canonical mismatch (expected ${expectedCanonical}, got ${canonicalMatch?.[1] ?? "none"})`,
			);
		}

		// Robots directive
		if (!html.includes("max-image-preview:large")) {
			errors.push(`${routePath}: missing max-image-preview:large in robots meta`);
		}

		// Exactly one H1
		const h1Matches = html.match(/<h1[\s>]/g) ?? [];
		if (h1Matches.length !== 1) {
			errors.push(`${routePath}: expected 1 <h1>, found ${h1Matches.length}`);
		}

		// Valid JSON-LD blocks
		for (const m of html.matchAll(
			/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
		)) {
			try {
				JSON.parse(m[1]);
				jsonLdCount++;
			} catch (err) {
				errors.push(
					`${routePath}: invalid JSON-LD (${err instanceof Error ? err.message : String(err)})`,
				);
			}
		}

		// Internal links
		for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
			const href = m[1];
			if (
				href.startsWith("/assets/") ||
				/\.(png|ico|svg|webmanifest|xml|txt|css|js)$/i.test(href)
			) {
				continue;
			}
			if (!validPaths.has(href)) {
				errors.push(`${routePath}: broken internal link -> ${href}`);
			}
		}
	}

	if (errors.length > 0) {
		console.error(`SEO verification failed (${errors.length} issue(s)):`);
		for (const err of errors) {
			console.error(`  - ${err}`);
		}
		process.exit(1);
	}

	console.log(
		`SEO verification passed: ${routeFiles.length} routes, ${sitemapPaths.size} sitemap URLs, ${jsonLdCount} valid JSON-LD blocks, 0 broken links.`,
	);
}

main();
