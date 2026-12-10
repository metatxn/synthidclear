import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FaqAccordion, type FaqItem } from "#/components/FaqAccordion";
import { IconRemovalWorkspace } from "#/components/IconRemovalWorkspace";
import { JsonLd } from "#/components/JsonLd";
import {
	buildBreadcrumbSchema,
	buildFaqSchema,
	buildHowToSchema,
	buildRouteHead,
	buildSoftwareAppSchema,
} from "#/lib/seo";

const PATH = "/visible-icon-remover";
const TITLE = "Visible Icon & Corner Logo Remover";
const DESCRIPTION =
	"Remove visible corner marks, Gemini sparkles, Veo logos, and moving video icons from photos and videos locally in your browser via WebCodecs with zero uploads.";

const ICON_STEPS = [
	"Drop an image (PNG, JPEG, WebP, AVIF) or video (MP4, MOV, WebM, MKV) into the local editor above.",
	"Draw a tight box around the visible corner sparkle, icon, or logo. For moving video marks, scrub the filmstrip and add keyframes where the logo shifts.",
	"Preview the repaired frame or play back the edited clip in real time, and optionally trim an outro card, crop borders, rotate, or mute audio.",
	"Export your cleaned PNG image or metadata-free MP4/WebM video locally (with direct-to-disk streaming available for large 4K clips).",
] as const;

const ICON_FEATURES = [
	"Repairs visible corner marks such as Gemini sparkles, Veo corner logos, and small overlays locally in your browser",
	"Frame-accurate video keyframing with 10-frame filmstrip scrubber and real-time repaired playback",
	"Lossless trim, border crop, rotation baking, mute, and automatic hidden metadata stripping on export",
	"Web Worker + WebCodecs processing with direct-to-disk streaming for 4K exports and zero uploads",
] as const;

const ICON_FAQS: readonly FaqItem[] = [
	{
		question:
			"Can this remove the visible Gemini sparkle or Veo/Sora corner logo?",
		answer:
			"Yes, for visible marks drawn onto the image or video frame. Draw a tight selection around the corner sparkle or logo and preview the pixel repair locally. For moving logos in video clips, place keyframes right before and after each jump so the repair box tracks cleanly.",
	},
	{
		question: "Does this also remove invisible Google SynthID watermarks?",
		answer:
			"No. This editor only repairs visible corner marks drawn into a small region of the frame and strips container metadata (C2PA, EXIF, XMP) on export. Imperceptible pixel-wide watermarks like Google SynthID are outside its scope.",
	},
	{
		question: "When should I trim or crop instead of using the repair box?",
		answer:
			"If a video has a trailing logo end-card, use Trim to cut those seconds cleanly. If a static logo sits right on a top or bottom bar, cropping removes it with no pixel blending at all.",
	},
	{
		question: "Are my photos or videos uploaded to a server during repair?",
		answer:
			"Never. All pixel repair and WebCodecs video encoding run inside a local Web Worker on your own device.",
	},
];

export const Route = createFileRoute("/visible-icon-remover")({
	head: () =>
		buildRouteHead({
			title:
				"Remove Visible Corner Logos & AI Sparkles (Photo & Video) | SynthIDClear",
			description: DESCRIPTION,
			path: PATH,
		}),
	component: VisibleIconRemover,
});

function VisibleIconRemover() {
	return (
		<div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6">
			<JsonLd
				data={buildBreadcrumbSchema([
					{ name: "Home", path: "/" },
					{ name: "All Free Tools", path: "/tools" },
					{ name: TITLE, path: PATH },
				])}
			/>
			<JsonLd
				data={buildSoftwareAppSchema({
					name: `SynthIDClear — ${TITLE}`,
					description: DESCRIPTION,
					path: PATH,
					featureList: ICON_FEATURES,
				})}
			/>
			<JsonLd
				data={buildHowToSchema({
					name: "How to remove visible corner logos and sparkles from photos and videos",
					description: DESCRIPTION,
					path: PATH,
					steps: ICON_STEPS,
				})}
			/>
			<JsonLd data={buildFaqSchema(ICON_FAQS)} />

			<header className="mx-auto flex max-w-3xl flex-col gap-3 text-center">
				<h1 className="m-0 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-(--text-primary) sm:text-4xl">
					Remove visible corner logos &amp; icons from photos and videos
				</h1>
				<p className="mx-auto my-0 max-w-2xl text-base leading-relaxed text-pretty text-(--text-secondary)">
					Select a Gemini corner sparkle, a Veo or Sora corner logo, or another
					small visible mark. The local editor fills your selection using
					surrounding pixels, strips hidden metadata on export, and never
					uploads your media.
				</p>
			</header>

			<IconRemovalWorkspace />

			<section aria-labelledby="icon-modes-heading" className="space-y-4">
				<h2
					id="icon-modes-heading"
					className="m-0 text-2xl font-semibold tracking-tight text-(--text-primary)"
				>
					Choosing the cleanest method: repair, crop, or trim
				</h2>
				<div className="grid gap-3 md:grid-cols-3">
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							Corner sparkles &amp; static icons
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Draw a tight box around small marks on simple backgrounds (sky,
							wall, gradient) so surrounding pixels blend cleanly without
							touching the rest of the image.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							Moving video watermarks
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Use the 10-frame filmstrip and{" "}
							<code className="font-mono text-xs">-1f</code>/
							<code className="font-mono text-xs">+1f</code> step controls to
							place keyframes on the exact frame a logo jumps corners.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							Outro cards &amp; edge bars
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Trim trailing AI outro cards or crop border strips cleanly, with
							hidden C2PA and container metadata removed automatically on
							export.
						</p>
					</div>
				</div>
			</section>

			<aside
				aria-label="Scope and export details"
				className="flex flex-col gap-2.5 rounded-2xl border border-(--border-color) bg-(--bg-surface) px-5 py-4 text-sm leading-relaxed text-(--text-secondary)"
			>
				<p className="m-0">
					Small marks on simple backgrounds work best. Images export as a still
					PNG. Videos (MP4, MOV, WebM, MKV) are processed locally in a Web
					Worker via WebCodecs at matching source bitrate with hidden metadata
					stripped by default, plus optional trim, crop, rotate, mute, and
					direct-to-disk streaming for large exports.
				</p>
				<div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5">
					<Link
						to="/can-you-remove-synthid"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Visible marks vs. invisible SynthID watermarks
						<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
					</Link>
					<Link
						to="/advanced-media-guide"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Read the Advanced Video &amp; Audio Operations Guide
						<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
					</Link>
				</div>
			</aside>

			<FaqAccordion
				heading="Common questions"
				items={ICON_FAQS}
				className="mt-0"
			/>
		</div>
	);
}
