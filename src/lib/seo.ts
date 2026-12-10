import type { FaqItem } from "#/components/FaqAccordion";

export const SITE_NAME = "SynthIDClear";
export const SITE_URL = "https://synthidclear.com";

interface RouteSeoOptions {
	title: string;
	description: string;
	path: string;
	type?: "website" | "article";
	publishedTime?: string;
	modifiedTime?: string;
	imageAlt?: string;
}

export function buildRouteHead({
	title,
	description,
	path,
	type = "website",
	publishedTime,
	modifiedTime,
	imageAlt,
}: RouteSeoOptions) {
	const canonical = `${SITE_URL}${path === "/" ? "/" : path}`;
	const ogImage = `${SITE_URL}/og-image.png`;
	const resolvedImageAlt =
		imageAlt ??
		`${title} — Remove hidden AI tags, C2PA, prompts, and GPS locally in your browser.`;
	const meta: Array<Record<string, string>> = [
		{ title },
		{ name: "description", content: description },
		{
			name: "robots",
			content:
				"index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
		},
		{ property: "og:type", content: type },
		{ property: "og:locale", content: "en_US" },
		{ property: "og:site_name", content: SITE_NAME },
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{ property: "og:url", content: canonical },
		{ property: "og:image", content: ogImage },
		{ property: "og:image:width", content: "1200" },
		{ property: "og:image:height", content: "630" },
		{ property: "og:image:alt", content: resolvedImageAlt },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: title },
		{ name: "twitter:description", content: description },
		{ name: "twitter:image", content: ogImage },
	];

	if (type === "article" && publishedTime) {
		meta.push({ property: "article:published_time", content: publishedTime });
	}
	if (type === "article" && modifiedTime) {
		meta.push({ property: "article:modified_time", content: modifiedTime });
	}

	return {
		meta,
		links: [{ rel: "canonical", href: canonical }],
	};
}

export function buildWebsiteSchema() {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Organization",
				"@id": `${SITE_URL}/#organization`,
				name: SITE_NAME,
				url: `${SITE_URL}/`,
				description:
					"Browser-based media privacy toolkit for inspecting and losslessly removing C2PA Content Credentials, AI creator tags, prompts, EXIF, and GPS metadata with zero server uploads.",
				logo: {
					"@type": "ImageObject",
					url: `${SITE_URL}/icon-512.png`,
					width: 512,
					height: 512,
				},
				knowsAbout: [
					"C2PA Content Credentials",
					"IPTC DigitalSourceType",
					"Google SynthID watermarks",
					"EXIF and GPS metadata privacy",
					"MP4, MOV, MKV, and WebM container metadata",
					"ID3, Vorbis, and RIFF audio metadata",
					"Client-side Web Worker media processing",
				],
			},
			{
				"@type": "WebSite",
				"@id": `${SITE_URL}/#website`,
				name: SITE_NAME,
				alternateName: "synthidclear.com",
				url: `${SITE_URL}/`,
				description:
					"100% browser-based metadata cleaner and media privacy toolkit for photos, videos, audio, and PDFs (PNG, JPEG, WebP, HEIC, AVIF, MP4, MOV, MKV, WebM, MP3, WAV, FLAC, OGG, M4A, AAC, PDF) with zero uploads and lossless quality.",
				inLanguage: "en-US",
				publisher: {
					"@id": `${SITE_URL}/#organization`,
				},
			},
		],
	};
}

const DEFAULT_SOFTWARE_FEATURES = [
	"100% client-side browser processing with zero server uploads",
	"Lossless metadata stripping for PNG, JPEG, WebP, HEIC, AVIF, MP4, MOV, MKV, WebM, MP3, WAV, FLAC, OGG, M4A, AAC, and PDF",
	"Removes C2PA / JUMBF Content Credentials, XMP DigitalSourceType, EXIF, GPS, IPTC, QuickTime & Matroska tags, ID3/Vorbis/RIFF audio tags, PDF Info/XMP, and PNG prompt chunks",
	"Preserves ICC color profiles (Display P3 / sRGB) by default",
	"Built-in re-scan verification confirming 0 metadata items remain",
] as const;

export function buildSoftwareAppSchema({
	name,
	description,
	path,
	featureList,
}: {
	name: string;
	description: string;
	path: string;
	featureList?: readonly string[];
}) {
	return {
		"@context": "https://schema.org",
		"@type": "SoftwareApplication",
		name,
		applicationCategory: "UtilitiesApplication",
		operatingSystem: "Any (Web Browser)",
		browserRequirements:
			"Requires a modern web browser with JavaScript enabled. Processing runs locally via Web Workers.",
		isAccessibleForFree: true,
		url: `${SITE_URL}${path === "/" ? "/" : path}`,
		description,
		publisher: {
			"@type": "Organization",
			"@id": `${SITE_URL}/#organization`,
			name: SITE_NAME,
			url: `${SITE_URL}/`,
		},
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "USD",
		},
		featureList: featureList
			? [...featureList]
			: [...DEFAULT_SOFTWARE_FEATURES],
	};
}

export function buildFaqSchema(items: readonly FaqItem[]) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.answer,
			},
		})),
	};
}

export interface BreadcrumbItem {
	name: string;
	path: string;
}

export function buildBreadcrumbSchema(items: readonly BreadcrumbItem[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: `${SITE_URL}${item.path === "/" ? "/" : item.path}`,
		})),
	};
}

export function buildArticleSchema({
	headline,
	description,
	path,
	datePublished,
	dateModified,
	about,
}: {
	headline: string;
	description: string;
	path: string;
	datePublished: string;
	dateModified: string;
	about?: readonly string[];
}) {
	const url = `${SITE_URL}${path === "/" ? "/" : path}`;
	return {
		"@context": "https://schema.org",
		"@type": "TechArticle",
		headline,
		description,
		url,
		mainEntityOfPage: {
			"@type": "WebPage",
			"@id": url,
		},
		image: `${SITE_URL}/og-image.png`,
		datePublished,
		dateModified,
		inLanguage: "en-US",
		...(about && about.length > 0 ? { about: [...about] } : {}),
		author: {
			"@type": "Organization",
			"@id": `${SITE_URL}/#organization`,
			name: SITE_NAME,
			url: `${SITE_URL}/`,
		},
		publisher: {
			"@type": "Organization",
			"@id": `${SITE_URL}/#organization`,
			name: SITE_NAME,
			url: `${SITE_URL}/`,
			logo: {
				"@type": "ImageObject",
				url: `${SITE_URL}/icon-512.png`,
				width: 512,
				height: 512,
			},
		},
	};
}

export function buildHowToSchema({
	name,
	description,
	path,
	steps,
}: {
	name: string;
	description: string;
	path: string;
	steps: readonly string[];
}) {
	const url = `${SITE_URL}${path === "/" ? "/" : path}`;
	return {
		"@context": "https://schema.org",
		"@type": "HowTo",
		name,
		description,
		url,
		tool: {
			"@type": "HowToTool",
			name: SITE_NAME,
		},
		step: steps.map((text, index) => ({
			"@type": "HowToStep",
			position: index + 1,
			name: `Step ${index + 1}`,
			text,
		})),
	};
}

export interface CollectionListItem {
	name: string;
	path: string;
	description?: string;
}

export function buildCollectionPageSchema({
	name,
	description,
	path,
	items,
}: {
	name: string;
	description: string;
	path: string;
	items: readonly CollectionListItem[];
}) {
	const url = `${SITE_URL}${path === "/" ? "/" : path}`;
	return {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name,
		description,
		url,
		inLanguage: "en-US",
		isPartOf: {
			"@id": `${SITE_URL}/#website`,
		},
		mainEntity: {
			"@type": "ItemList",
			numberOfItems: items.length,
			itemListElement: items.map((item, index) => ({
				"@type": "ListItem",
				position: index + 1,
				name: item.name,
				url: `${SITE_URL}${item.path === "/" ? "/" : item.path}`,
				...(item.description ? { description: item.description } : {}),
			})),
		},
	};
}
