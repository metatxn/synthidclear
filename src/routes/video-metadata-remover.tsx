import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Terminal } from "lucide-react";
import { CleanerWorkspace } from "#/components/CleanerWorkspace";
import { FaqAccordion, type FaqItem } from "#/components/FaqAccordion";
import { JsonLd } from "#/components/JsonLd";
import { VideoCliPanel } from "#/components/VideoCliPanel";
import { VIDEO_ACCEPT } from "#/lib/format";
import {
	buildBreadcrumbSchema,
	buildFaqSchema,
	buildHowToSchema,
	buildRouteHead,
	buildSoftwareAppSchema,
} from "#/lib/seo";

const VIDEO_STEPS = [
	"Drop your MP4, MOV, MKV, or WebM video into the local cleaner above. Nothing is uploaded to any server.",
	"Inspect detected C2PA Content Credentials (uuid boxes), AI generator tags, GPS coordinates, QuickTime atoms, and track handler names.",
	"Click Clean Video to strip all metadata losslessly via zero-copy remuxing, or switch to Convert mode for a fresh MP4/WebM export.",
	"Confirm After Clean (0) and download your cleaned video with original video and audio streams untouched.",
] as const;

const VIDEO_FEATURES = [
	"Losslessly removes C2PA Content Credentials and AI metadata from MP4, MOV, MKV, and WebM videos",
	"Strips QuickTime udta/meta/ilst atoms, GPS location, camera model, track names, and creation dates",
	"Zero-copy binary slicing and Mediabunny remuxing with 0% pixel or audio re-encoding",
	"100% browser-based processing with zero file size upload limits and built-in re-scan verification",
] as const;

const VIDEO_FAQS: readonly FaqItem[] = [
	{
		question: "Can I remove C2PA and AI metadata from MP4 and MOV videos?",
		answer:
			"Yes. AI video generators such as OpenAI Sora and C2PA-enabled editors embed signed C2PA Content Credentials inside MP4/MOV uuid boxes alongside encoder and generator tags. SynthIDClear detects and strips those boxes losslessly inside your browser.",
	},
	{
		question:
			"How can my browser clean MP4, MOV, MKV, and WebM files so quickly?",
		answer:
			"SynthIDClear strips container headers and remuxes video and audio streams directly on your device without re-encoding pixels. Even large clips clean quickly with zero quality loss.",
	},
	{
		question: "Does cleaning video metadata lose any video or audio quality?",
		answer:
			"No. In the default lossless mode, your original video and audio frames stay 100% untouched. Only hidden metadata tags, C2PA labels, GPS, and timestamps are removed. You can also switch to Convert / Re-encode mode if you want to convert MOV, MKV, or WebM to MP4.",
	},
	{
		question: "What if I have a multi-gigabyte video file?",
		answer:
			"MP4, MOV, MKV, and WebM all clean directly in your browser. If you are processing massive multi-GB 4K archives offline, you can still expand the terminal helper at the bottom of this page for FFmpeg CLI commands.",
	},
	{
		question: "Will removing video metadata erase invisible AI watermarks?",
		answer:
			"No. Cleaning removes hidden file data like dates, GPS, encoder tags, and C2PA labels, while invisible video or audio watermarks like Google SynthID live inside the media signal itself.",
	},
];

export const Route = createFileRoute("/video-metadata-remover")({
	head: () =>
		buildRouteHead({
			title:
				"Video Metadata & C2PA Remover: MP4, MOV, MKV & WebM | SynthIDClear",
			description:
				"Remove C2PA Content Credentials, AI metadata, GPS coordinates, and camera tags from MP4, MOV, MKV, and WebM videos locally in your browser with zero uploads and zero re-encoding.",
			path: "/video-metadata-remover",
		}),
	component: VideoMetadataRemoverPage,
});

function VideoMetadataRemoverPage() {
	return (
		<div className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6">
			<JsonLd
				data={buildBreadcrumbSchema([
					{ name: "Home", path: "/" },
					{
						name: "Video Metadata & C2PA Remover",
						path: "/video-metadata-remover",
					},
				])}
			/>
			<JsonLd
				data={buildSoftwareAppSchema({
					name: "SynthIDClear — Video Metadata & C2PA Remover",
					description:
						"Lossless in-browser MP4, MOV, MKV, and WebM C2PA, AI metadata, and GPS remover with zero uploads.",
					path: "/video-metadata-remover",
					featureList: VIDEO_FEATURES,
				})}
			/>
			<JsonLd
				data={buildHowToSchema({
					name: "How to remove C2PA and AI metadata from video",
					description:
						"Strip C2PA Content Credentials, AI tags, GPS, and QuickTime metadata from MP4, MOV, MKV, and WebM files without re-encoding.",
					path: "/video-metadata-remover",
					steps: VIDEO_STEPS,
				})}
			/>
			<JsonLd data={buildFaqSchema(VIDEO_FAQS)} />

			<section className="mx-auto flex max-w-3xl flex-col gap-3 text-center">
				<h1 className="m-0 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-(--text-primary) sm:text-4xl">
					Remove C2PA, AI Metadata &amp; GPS from Video
				</h1>
				<p className="mx-auto my-0 max-w-2xl text-base leading-relaxed text-pretty text-(--text-secondary)">
					Losslessly strip C2PA Content Credentials, AI generator tags, GPS
					location, camera info, track names, and creation dates from MP4, MOV,
					MKV, and WebM videos right in your browser with zero uploads.
				</p>
			</section>

			<section
				aria-label="Short answer"
				className="mx-auto max-w-3xl rounded-2xl border border-(--border-color) bg-(--bg-surface) px-5 py-4"
			>
				<p className="m-0 text-xs font-semibold tracking-wide text-(--brand-color) uppercase">
					How video metadata cleaning works
				</p>
				<p className="mt-1.5 mb-0 text-sm leading-relaxed text-(--text-primary)">
					Video C2PA manifests and AI labels live in container boxes (MP4/MOV{" "}
					<code className="font-mono text-xs">uuid</code>,{" "}
					<code className="font-mono text-xs">udta</code>,{" "}
					<code className="font-mono text-xs">meta</code>, and Matroska{" "}
					<code className="font-mono text-xs">SimpleTag</code> entries) rather
					than inside the video frames. SynthIDClear removes those container
					atoms while copying compressed video and audio streams untouched, so
					cleaning finishes in seconds with 0% quality loss.
				</p>
			</section>

			<CleanerWorkspace
				accept={VIDEO_ACCEPT}
				dropzoneHeading="Drop MP4, MOV, MKV, or WebM videos here"
				dropzoneSubtext="Removes C2PA uuid boxes, AI tags, GPS & QuickTime atoms · Stays on your device"
				hideSampleButton
			/>

			<section aria-labelledby="video-containers-heading" className="space-y-4">
				<h2
					id="video-containers-heading"
					className="m-0 text-2xl font-semibold tracking-tight text-(--text-primary)"
				>
					What gets removed from each video container
				</h2>
				<div className="grid gap-3 md:grid-cols-3">
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							MP4 &amp; MOV C2PA boxes
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Strips signed C2PA / JUMBF{" "}
							<code className="font-mono text-xs">uuid</code> boxes and XMP
							blocks written by OpenAI Sora, Google Veo, and C2PA video editors
							while updating <code className="font-mono text-xs">stco</code>/
							<code className="font-mono text-xs">co64</code> offsets cleanly.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							QuickTime GPS &amp; camera atoms
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Deletes <code className="font-mono text-xs">udta</code>,{" "}
							<code className="font-mono text-xs">meta</code>,{" "}
							<code className="font-mono text-xs">ilst</code>,{" "}
							<code className="font-mono text-xs">keys</code>, iPhone GPS
							coordinates, and <code className="font-mono text-xs">mvhd</code>/
							<code className="font-mono text-xs">tkhd</code> creation dates.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							MKV &amp; WebM Matroska tags
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Remuxes encoded video and audio packets into a clean container
							with Matroska <code className="font-mono text-xs">SimpleTag</code>{" "}
							fields, attachments, cover art, and encoder strings stripped.
						</p>
					</div>
				</div>
				<div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
					<Link
						to="/sora-video-metadata"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Sora Video C2PA Guide
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/veo-video-metadata"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Google Veo Video Guide
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/tiktok-ai-label"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						TikTok AI Label Guide
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/remove-c2pa-metadata"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Image &amp; Video C2PA Remover
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
				</div>
			</section>

			<FaqAccordion heading="Common questions" items={VIDEO_FAQS} />

			{/* Subtle collapsible disclosure so terminal commands stay tucked away from everyday users */}
			<details className="group rounded-2xl border border-(--border-color) bg-(--bg-card) px-5 py-4">
				<summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-(--text-secondary) hover:text-(--text-primary) [&::-webkit-details-marker]:hidden">
					<span className="inline-flex items-center gap-2">
						<Terminal
							className="h-4 w-4 text-(--text-muted)"
							aria-hidden="true"
						/>
						<span>
							Advanced: Need multi-GB offline FFmpeg terminal commands?
						</span>
					</span>
					<ChevronDown
						className="h-4 w-4 shrink-0 text-(--text-muted) transition-transform group-open:rotate-180"
						aria-hidden="true"
					/>
				</summary>
				<div className="mt-4 border-t border-(--border-color) pt-4">
					<VideoCliPanel />
				</div>
			</details>
		</div>
	);
}
