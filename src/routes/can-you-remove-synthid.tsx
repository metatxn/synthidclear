import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Info, ShieldAlert } from "lucide-react";
import { CleanerWorkspace } from "#/components/CleanerWorkspace";
import { FaqAccordion, type FaqItem } from "#/components/FaqAccordion";
import { JsonLd } from "#/components/JsonLd";
import {
	buildArticleSchema,
	buildBreadcrumbSchema,
	buildFaqSchema,
	buildRouteHead,
} from "#/lib/seo";

const PATH = "/can-you-remove-synthid";
const PUBLISHED_DATE = "2026-12-10";
const TITLE = "Can You Remove Google SynthID? Metadata vs. Pixel Watermarks";
const DESCRIPTION =
	"Can Google SynthID be removed? Learn how pixel watermarks differ from removable C2PA & IPTC metadata, and inspect Gemini or Veo files locally.";

const SYNTHID_FAQS: readonly FaqItem[] = [
	{
		question: "Can a metadata cleaner remove Google SynthID?",
		answer:
			"No. Google SynthID is embedded directly into the pixels of an image, the frames of a video, or the waveform of an audio file. Metadata cleaners only strip container headers (such as C2PA, IPTC, XMP, and EXIF), so SynthID remains detectable after metadata removal.",
	},
	{
		question:
			"What can you actually remove from a Gemini, Imagen, or Veo file?",
		answer:
			"You can inspect and losslessly strip all container metadata, including IPTC DigitalSourceType (trainedAlgorithmicMedia), Google AI credit fields in XMP, C2PA Content Credentials, timestamps, and MP4 encoder tags. If a file also has a visible corner sparkle or logo, a local pixel repair tool can edit that visible area.",
	},
	{
		question: "Does cropping, screenshotting, or re-saving erase SynthID?",
		answer:
			"Usually no. Google DeepMind designed SynthID to survive routine edits such as JPEG/WebP recompression, resizing, light cropping, color adjustments, and format conversions. Only destructive edits that heavily degrade the image or clip tend to weaken detection.",
	},
	{
		question:
			"How can I check if my image has C2PA or IPTC metadata vs. SynthID?",
		answer:
			"Drop the file into SynthIDClear's local checker above. It scans every container header (C2PA, XMP, IPTC, EXIF, PNG chunks, and MP4 boxes) inside your browser with zero uploads. Note that detecting invisible SynthID pixel patterns requires Google's own SynthID verification tools.",
	},
	{
		question:
			"Why is this site named SynthIDClear if it does not remove SynthID?",
		answer:
			"Most people searching for SynthID removal are actually running into C2PA manifests, IPTC AI tags, or visible corner logos that trigger automatic social media labels or leak prompt and edit metadata. SynthIDClear gives you a fast, private way to inspect and remove all removable container metadata and visible corner marks while being upfront about pixel-level watermarks.",
	},
];

const LAYER_ROWS = [
	{
		layer: "Google SynthID (pixel / audio watermark)",
		where: "Baked directly into image pixels, video frames, or audio waveforms",
		usedBy: "Google Gemini, Imagen, Veo, Lyria",
		metadataCleaner: "Stays intact (cannot be stripped via metadata)",
		whatToUse: "No lossless remover exists; verify with Google SynthID tools",
	},
	{
		layer: "C2PA Content Credentials",
		where: "PNG caBX, JPEG APP11 JUMBF, WebP C2PA, MP4/HEIC uuid box",
		usedBy: "ChatGPT, Sora, Adobe Firefly, Photoshop, supported Google exports",
		metadataCleaner: "Removed 100% losslessly (0% pixel loss)",
		whatToUse: "C2PA & AI Tag Remover or Video Metadata Remover",
	},
	{
		layer: "IPTC & XMP AI source tags",
		where: "XMP/IPTC DigitalSourceType (trainedAlgorithmicMedia) & credit tags",
		usedBy: "Gemini, Imagen, Midjourney, Adobe Firefly, Photoshop, ChatGPT",
		metadataCleaner: "Removed 100% losslessly (0% pixel loss)",
		whatToUse: "All-in-One Cleaner or AI-Only Remover (keeps camera EXIF)",
	},
	{
		layer: "Visible corner sparkle / logo",
		where: "Rendered directly onto corner pixels or video frames",
		usedBy: "Free-tier Gemini images, Veo clips, Sora moving corner logo",
		metadataCleaner: "Stays intact (pixels are untouched in lossless mode)",
		whatToUse:
			"Visible Icon Remover (local pixel repair or lossless trim/crop)",
	},
] as const;

export const Route = createFileRoute("/can-you-remove-synthid")({
	head: () =>
		buildRouteHead({
			title: "Can You Remove Google SynthID? Explained | SynthIDClear",
			description: DESCRIPTION,
			path: PATH,
			type: "article",
			publishedTime: PUBLISHED_DATE,
			modifiedTime: PUBLISHED_DATE,
		}),
	component: CanYouRemoveSynthIdPage,
});

function CanYouRemoveSynthIdPage() {
	return (
		<div className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6">
			<JsonLd
				data={buildBreadcrumbSchema([
					{ name: "Home", path: "/" },
					{ name: "Guides", path: "/guides" },
					{ name: "Can You Remove Google SynthID?", path: PATH },
				])}
			/>
			<JsonLd
				data={buildArticleSchema({
					headline: TITLE,
					description: DESCRIPTION,
					path: PATH,
					datePublished: PUBLISHED_DATE,
					dateModified: PUBLISHED_DATE,
					about: [
						"Google SynthID",
						"C2PA Content Credentials",
						"IPTC DigitalSourceType",
						"AI image watermarks",
						"AI metadata removal",
					],
				})}
			/>
			<JsonLd data={buildFaqSchema(SYNTHID_FAQS)} />

			<header className="mx-auto flex max-w-3xl flex-col items-center gap-3.5 text-center">
				<div className="inline-flex items-center gap-2 rounded-full border border-(--border-color) bg-(--bg-surface) px-3 py-1 text-xs font-medium text-(--text-secondary)">
					<span>Technical Guide · Updated December 2026</span>
				</div>
				<h1 className="m-0 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-(--text-primary) sm:text-4xl">
					Can you remove Google SynthID? What metadata cleaning removes vs.
					leaves intact
				</h1>
				<p className="mx-auto my-0 max-w-2xl text-base leading-relaxed text-pretty text-(--text-secondary)">
					Many tools claim "1-click SynthID removal," but most only strip file
					headers. Here is the exact technical difference between invisible
					SynthID pixel watermarks, removable AI metadata, and visible corner
					logos.
				</p>
			</header>

			{/* Direct AEO Short Answer Box */}
			<section
				aria-labelledby="short-answer-heading"
				className="mx-auto max-w-3xl rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6"
			>
				<h2
					id="short-answer-heading"
					className="m-0 text-xs font-semibold tracking-wide text-(--brand-color) uppercase"
				>
					Short answer
				</h2>
				<p className="mt-2 mb-0 text-sm leading-relaxed text-(--text-primary)">
					<strong>No metadata remover can erase Google SynthID.</strong> SynthID
					is an imperceptible watermark embedded directly into the pixels of an
					image, the frames of a video, or the waveform of an audio file so it
					survives re-saving and header stripping. However, Gemini, Imagen, and
					Veo exports also carry removable file metadata (C2PA manifests, IPTC{" "}
					<code className="font-mono text-xs">DigitalSourceType</code>, and XMP
					tags) and sometimes a visible corner mark. You can inspect and strip
					every removable header losslessly below.
				</p>
			</section>

			{/* Side-by-side 4-Layer Comparison Table */}
			<section aria-labelledby="layers-table-heading" className="space-y-4">
				<div className="space-y-1">
					<h2
						id="layers-table-heading"
						className="m-0 text-2xl font-semibold tracking-tight text-(--text-primary)"
					>
						SynthID vs. C2PA vs. IPTC vs. visible corner logos
					</h2>
					<p className="m-0 text-sm text-(--text-secondary)">
						Four separate signals get lumped together as "AI watermarks." Only
						container headers are removed losslessly.
					</p>
				</div>

				<section
					// biome-ignore lint/a11y/noNoninteractiveTabindex: Scrollable table region requires keyboard focus to scroll horizontally
					tabIndex={0}
					aria-labelledby="layers-table-caption"
					className="responsive-table-wrap rounded-2xl border border-(--border-color) bg-(--bg-card)"
				>
					<table className="responsive-table responsive-table-medium w-full text-left text-sm">
						<caption id="layers-table-caption" className="visually-hidden">
							Comparison of SynthID, C2PA, IPTC tags, and visible corner logos
							showing where each lives and what metadata cleaning removes
						</caption>
						<thead>
							<tr className="border-b border-(--border-color) bg-(--bg-surface) text-xs font-semibold tracking-wide text-(--text-secondary) uppercase">
								<th scope="col" className="px-4 py-3">
									Signal layer
								</th>
								<th scope="col" className="px-4 py-3">
									Where it lives
								</th>
								<th scope="col" className="px-4 py-3">
									Used by
								</th>
								<th scope="col" className="px-4 py-3">
									After metadata cleaning
								</th>
								<th scope="col" className="px-4 py-3">
									Best tool
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-(--border-color)">
							{LAYER_ROWS.map((row) => (
								<tr key={row.layer} className="align-top">
									<th
										scope="row"
										className="px-4 py-3.5 text-sm font-semibold text-(--text-primary)"
									>
										{row.layer}
									</th>
									<td
										data-label="Where it lives"
										className="px-4 py-3.5 text-xs leading-relaxed text-(--text-secondary)"
									>
										{row.where}
									</td>
									<td
										data-label="Used by"
										className="px-4 py-3.5 text-xs leading-relaxed text-(--text-secondary)"
									>
										{row.usedBy}
									</td>
									<td
										data-label="After metadata cleaning"
										className="px-4 py-3.5 text-xs leading-relaxed font-medium text-(--text-primary)"
									>
										{row.metadataCleaner}
									</td>
									<td
										data-label="Best tool"
										className="px-4 py-3.5 text-xs leading-relaxed text-(--text-secondary)"
									>
										{row.whatToUse}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</section>
			</section>

			{/* 3-Card Deep Dive */}
			<section
				aria-labelledby="how-synthid-works-heading"
				className="space-y-4"
			>
				<h2
					id="how-synthid-works-heading"
					className="m-0 text-2xl font-semibold tracking-tight text-(--text-primary)"
				>
					Why SynthID survives standard image and video cleaning
				</h2>
				<div className="grid gap-4 md:grid-cols-3">
					<div className="space-y-2 rounded-2xl border border-(--border-color) bg-(--bg-card) p-5">
						<span className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--warning-color)">
							<ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
							Pixel &amp; frequency domain
						</span>
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							Stored inside the media itself
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Instead of writing a text tag in the file header, SynthID makes
							tiny, statistically coordinated shifts across thousands of pixels
							or audio frequencies during generation. Stripping EXIF, XMP, or
							C2PA never touches those pixel values.
						</p>
					</div>

					<div className="space-y-2 rounded-2xl border border-(--border-color) bg-(--bg-card) p-5">
						<span className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--success-color)">
							<CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
							Removable right now
						</span>
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							What you actually can clean
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Most automatic AI labels on Instagram, TikTok, and CMS pipelines
							read container headers first: C2PA Content Credentials and IPTC{" "}
							<code className="font-mono text-xs">DigitalSourceType</code>.
							SynthIDClear strips every one of those headers locally with zero
							re-encoding.
						</p>
					</div>

					<div className="space-y-2 rounded-2xl border border-(--border-color) bg-(--bg-card) p-5">
						<span className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--text-muted)">
							<Info className="h-3.5 w-3.5" aria-hidden="true" />
							Visible corner marks
						</span>
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							Gemini sparkles &amp; Veo logos
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							If your file has a visible corner sparkle or trailing video logo
							card, metadata stripping leaves pixels untouched. Use our local{" "}
							<Link
								to="/visible-icon-remover"
								className="font-semibold text-(--brand-color) no-underline hover:underline"
							>
								Visible Icon Remover
							</Link>{" "}
							to repair small corner marks or trim an outro card in your
							browser.
						</p>
					</div>
				</div>
			</section>

			{/* Embedded Local Inspector / Cleaner */}
			<section aria-labelledby="inspect-file-heading" className="space-y-4">
				<div className="space-y-1 text-center">
					<h2
						id="inspect-file-heading"
						className="m-0 text-2xl font-semibold tracking-tight text-(--text-primary)"
					>
						Inspect and clean your file&apos;s metadata locally
					</h2>
					<p className="mx-auto my-0 max-w-2xl text-sm text-(--text-secondary)">
						Drop any Gemini, Imagen, Veo, ChatGPT, or camera file to see its
						exact C2PA, IPTC, XMP, and EXIF blocks and remove all container
						metadata with zero uploads.
					</p>
				</div>

				<CleanerWorkspace
					hideScopeBanner
					dropzoneHeading="Drop PNG, JPEG, WebP, HEIC, MP4, MOV, or audio files to inspect & clean"
					dropzoneSubtext="Removes C2PA, IPTC DigitalSourceType, XMP, prompts & GPS losslessly · Pixel SynthID stays intact"
				/>
			</section>

			{/* Related Links */}
			<section
				aria-labelledby="related-synthid-heading"
				className="flex flex-col justify-between gap-4 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6 sm:flex-row sm:items-center"
			>
				<div className="space-y-1">
					<h2
						id="related-synthid-heading"
						className="m-0 text-base font-semibold text-(--text-primary)"
					>
						Explore related tools &amp; guides
					</h2>
					<p className="m-0 text-sm text-(--text-secondary)">
						Compare how all 12 major AI generators embed metadata and watermarks
						in 2026.
					</p>
				</div>
				<div className="flex flex-wrap gap-3 text-sm">
					<Link
						to="/ai-metadata-matrix"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						2026 AI Metadata Matrix
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/gemini-image-metadata"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Gemini &amp; Imagen Guide
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/veo-video-metadata"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Google Veo Guide
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/remove-c2pa-metadata"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						C2PA &amp; AI Tag Remover
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
				</div>
			</section>

			<FaqAccordion
				heading="Common questions about Google SynthID"
				items={SYNTHID_FAQS}
				className="mt-0"
			/>
		</div>
	);
}
