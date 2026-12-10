import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CleanerWorkspace } from "#/components/CleanerWorkspace";
import { FaqAccordion, type FaqItem } from "#/components/FaqAccordion";
import { JsonLd } from "#/components/JsonLd";
import {
	buildBreadcrumbSchema,
	buildFaqSchema,
	buildHowToSchema,
	buildRouteHead,
	buildSoftwareAppSchema,
} from "#/lib/seo";

const C2PA_STEPS = [
	"Drop your PNG, JPEG, WebP, HEIC, AVIF, MP4, or MOV files into the cleaner. Inspection runs locally inside your browser with zero uploads.",
	"Review the detected C2PA Content Credentials (caBX, APP11 JUMBF, or MP4 uuid boxes) and IPTC DigitalSourceType tags.",
	"Click Clean Image or Clean Video (or switch to AI-Only mode in Options to keep camera EXIF and copyright intact).",
	"Check the After Clean (0) verification tab and download your lossless file with original pixels and color profile preserved.",
] as const;

const C2PA_FEATURES = [
	"Losslessly removes C2PA Content Credentials (caBX, APP11 JUMBF, WebP C2PA, and MP4/MOV/HEIC uuid boxes)",
	"Strips IPTC DigitalSourceType tags (trainedAlgorithmicMedia and compositeWithTrainedAlgorithmicMedia)",
	"100% browser-based Web Worker processing with zero uploads and zero pixel re-encoding",
	"Preserves Display P3 and sRGB ICC color profiles and verifies 0 remaining C2PA chunks",
] as const;

const C2PA_FAQS: readonly FaqItem[] = [
	{
		question:
			"Where are C2PA Content Credentials stored inside an image or video?",
		answer:
			"C2PA manifests are embedded inside container headers: caBX chunks in PNG, APP11 JUMBF segments in JPEG, C2PA/XMP chunks in WebP, and uuid boxes inside HEIC, AVIF, MP4, and MOV files alongside IPTC DigitalSourceType tags. SynthIDClear finds and strips all of them locally.",
	},
	{
		question:
			"Can I remove C2PA metadata from MP4 and MOV videos without re-encoding?",
		answer:
			"Yes. SynthIDClear slices C2PA uuid boxes and AI container atoms out of MP4 and MOV videos while copying video and audio streams untouched, keeping 100% original video quality.",
	},
	{
		question: "Does removing AI tags re-compress my image?",
		answer:
			"No. SynthIDClear removes C2PA and XMP metadata cleanly without re-compressing pixels, keeping original image quality and Display P3 / sRGB colors intact.",
	},
	{
		question: "Can I verify that all C2PA tags are gone?",
		answer:
			"Yes. Right after cleaning, SynthIDClear re-scans the output file and confirms all hidden AI tags and provenance data have been removed.",
	},
	{
		question: "Does removing C2PA also strip invisible pixel watermarks?",
		answer:
			"No. Pixel-level watermarks such as Google SynthID live inside the pixels rather than file metadata, so removing metadata headers does not erase them.",
	},
];

export const Route = createFileRoute("/remove-c2pa-metadata")({
	head: () =>
		buildRouteHead({
			title: "Remove C2PA Metadata & AI Tags (Free, Local) | SynthIDClear",
			description:
				"Strip C2PA Content Credentials and hidden AI creator labels from PNG, JPEG, WebP, HEIC, AVIF, MP4 & MOV locally in your browser with zero quality loss.",
			path: "/remove-c2pa-metadata",
		}),
	component: RemoveC2paPage,
});

function RemoveC2paPage() {
	return (
		<div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
			<JsonLd
				data={buildBreadcrumbSchema([
					{ name: "Home", path: "/" },
					{ name: "Remove AI Tags (C2PA)", path: "/remove-c2pa-metadata" },
				])}
			/>
			<JsonLd
				data={buildSoftwareAppSchema({
					name: "SynthIDClear — C2PA & AI Tag Remover",
					description:
						"Client-side tool to inspect and losslessly strip C2PA Content Credentials and AI creator metadata from photos and videos.",
					path: "/remove-c2pa-metadata",
					featureList: C2PA_FEATURES,
				})}
			/>
			<JsonLd
				data={buildHowToSchema({
					name: "How to remove C2PA metadata from photos and videos",
					description:
						"Strip C2PA Content Credentials and IPTC AI tags losslessly in your browser without uploading files.",
					path: "/remove-c2pa-metadata",
					steps: C2PA_STEPS,
				})}
			/>
			<JsonLd data={buildFaqSchema(C2PA_FAQS)} />

			<section className="mx-auto mb-8 flex max-w-3xl flex-col gap-3 text-center">
				<h1 className="m-0 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-(--text-primary) sm:text-4xl">
					Remove C2PA Metadata &amp; AI Content Credentials
				</h1>
				<p className="mx-auto my-0 max-w-2xl text-base leading-relaxed text-pretty text-(--text-secondary)">
					Strip hidden C2PA credentials and IPTC AI creator labels from PNG,
					JPEG, WebP, HEIC, AVIF, MP4, and MOV files right in your browser with
					zero uploads and zero quality loss.
				</p>
			</section>

			<section
				aria-label="Short answer"
				className="mx-auto mb-8 max-w-3xl rounded-2xl border border-(--border-color) bg-(--bg-surface) px-5 py-4"
			>
				<p className="m-0 text-xs font-semibold tracking-wide text-(--brand-color) uppercase">
					How C2PA removal works
				</p>
				<p className="mt-1.5 mb-0 text-sm leading-relaxed text-(--text-primary)">
					C2PA Content Credentials live in container headers (PNG{" "}
					<code className="font-mono text-xs">caBX</code>, JPEG{" "}
					<code className="font-mono text-xs">APP11</code>, WebP{" "}
					<code className="font-mono text-xs">C2PA</code>, and MP4/MOV/HEIC{" "}
					<code className="font-mono text-xs">uuid</code> boxes), separate from
					image pixels and video streams. SynthIDClear removes those boxes
					losslessly inside your browser and re-scans the output to confirm 0
					tags remain.
				</p>
			</section>

			<CleanerWorkspace
				dropzoneHeading="Drop PNG, JPEG, WebP, HEIC, AVIF, MP4, or MOV files to strip C2PA"
				dropzoneSubtext="Removes C2PA JUMBF manifests & IPTC DigitalSourceType tags locally · Zero pixel re-encoding"
			/>

			<section aria-labelledby="c2pa-where-heading" className="mt-12 space-y-4">
				<h2
					id="c2pa-where-heading"
					className="m-0 text-2xl font-semibold tracking-tight text-(--text-primary)"
				>
					Where C2PA Content Credentials live in each format
				</h2>
				<div className="grid gap-3 md:grid-cols-3">
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							PNG &amp; WebP
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Stored inside PNG <code className="font-mono text-xs">caBX</code>{" "}
							chunks and WebP C2PA/XMP RIFF chunks alongside IPTC AI source
							fields.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							JPEG, HEIC &amp; AVIF
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Embedded in JPEG <code className="font-mono text-xs">APP11</code>{" "}
							JUMBF segments or ISOBMFF UUID boxes in HEIC and AVIF photos.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							MP4 &amp; MOV Videos
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Stored as C2PA UUID boxes inside the MP4/MOV container (used by
							OpenAI Sora and C2PA-enabled video editors).
						</p>
					</div>
				</div>
				<div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
					<Link
						to="/video-metadata-remover"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Dedicated Video C2PA &amp; Metadata Remover
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/ai-only-metadata-remover"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Want to keep camera EXIF? Use AI-Only Remover
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/ai-metadata-checker"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Inspect C2PA details first
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/ai-metadata-matrix"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Compare 12 AI generators (2026 Matrix)
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
				</div>
			</section>

			<section aria-labelledby="c2pa-steps-heading" className="mt-12 space-y-4">
				<h2
					id="c2pa-steps-heading"
					className="m-0 text-2xl font-semibold tracking-tight text-(--text-primary)"
				>
					How to strip C2PA metadata without losing quality
				</h2>
				<ol className="m-0 flex max-w-3xl list-decimal flex-col gap-2 pl-5 text-sm leading-relaxed text-(--text-secondary) marker:font-semibold marker:text-(--text-primary)">
					{C2PA_STEPS.map((step) => (
						<li key={step}>{step}</li>
					))}
				</ol>
			</section>

			<FaqAccordion heading="Common questions" items={C2PA_FAQS} />
		</div>
	);
}
