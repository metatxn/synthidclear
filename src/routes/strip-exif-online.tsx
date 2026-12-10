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

const EXIF_STEPS = [
	"Drop your JPEG, HEIC, PNG, WebP, or AVIF photos into the EXIF cleaner. Scanning runs locally on your device.",
	"Review the detected GPS coordinates, camera make/model, timestamps, XMP edit history, and AI tags.",
	"Click Clean Image (or Clean All for a batch) to strip metadata losslessly without re-compressing pixels.",
	"Check After Clean (0) and download your cleaned photos with Display P3 or sRGB colors preserved.",
] as const;

const EXIF_FEATURES = [
	"Strips EXIF, GPS latitude/longitude, camera serial numbers, timestamps, XMP, and IPTC tags",
	"Supports JPEG, iPhone HEIC, PNG, WebP, and AVIF in unlimited local batches",
	"Zero JPEG re-compression and Display P3 / sRGB ICC color profiles preserved by default",
	"100% offline-capable browser Web Worker processing with zero uploads",
] as const;

const EXIF_FAQS: readonly FaqItem[] = [
	{
		question: "What personal data is hidden inside EXIF headers?",
		answer:
			"EXIF headers often store exact GPS latitude and longitude coordinates, capture timestamps, phone or camera model, serial numbers, lens info, and editing software names.",
	},
	{
		question: "Will stripping EXIF wash out my iPhone or Display P3 colors?",
		answer:
			"Not with SynthIDClear. Our default EXIF cleaner strips EXIF, XMP, and GPS data while keeping your original ICC color profile (APP2, iCCP, colr) intact so colors never look flat.",
	},
	{
		question: "Does removing EXIF online re-compress my JPEG photos?",
		answer:
			"No. SynthIDClear slices metadata segments (APP1, APP11, APP13, COM) out of the binary container without decoding or re-encoding pixel blocks, so image sharpness stays 100% identical.",
	},
	{
		question:
			"Can I clean EXIF from iPhone HEIC photos without converting them?",
		answer:
			"Yes. SynthIDClear strips Exif and XMP items directly inside HEIC ISOBMFF containers in Chrome, Safari, Firefox, and Edge, or lets you convert to clean JPG if needed.",
	},
	{
		question: "Is it safe to clean private photos here?",
		answer:
			"Yes. Your photos never leave your device. All EXIF inspection and removal runs locally inside your browser, even if you disconnect Wi-Fi after loading the page.",
	},
];

export const Route = createFileRoute("/strip-exif-online")({
	head: () =>
		buildRouteHead({
			title: "EXIF Cleaner: Remove Photo EXIF (No Upload) | SynthIDClear",
			description:
				"Scrub EXIF camera data, serial numbers, timestamps, XMP & GPS from JPEG, PNG, WebP, HEIC & AVIF photos locally in your browser with original colors kept.",
			path: "/strip-exif-online",
		}),
	component: StripExifPage,
});

function StripExifPage() {
	return (
		<div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
			<JsonLd
				data={buildBreadcrumbSchema([
					{ name: "Home", path: "/" },
					{ name: "Remove EXIF & GPS", path: "/strip-exif-online" },
				])}
			/>
			<JsonLd
				data={buildSoftwareAppSchema({
					name: "SynthIDClear — Private EXIF Cleaner & GPS Scrubber",
					description:
						"Losslessly remove EXIF, GPS location, XMP, and camera metadata from photos directly in the browser with zero uploads.",
					path: "/strip-exif-online",
					featureList: EXIF_FEATURES,
				})}
			/>
			<JsonLd
				data={buildHowToSchema({
					name: "How to clean EXIF metadata from photos online",
					description:
						"Remove EXIF, GPS coordinates, and camera serial numbers locally in your browser without re-compressing pixels.",
					path: "/strip-exif-online",
					steps: EXIF_STEPS,
				})}
			/>
			<JsonLd data={buildFaqSchema(EXIF_FAQS)} />

			<section className="mx-auto mb-8 flex max-w-3xl flex-col gap-3 text-center">
				<h1 className="m-0 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-(--text-primary) sm:text-4xl">
					EXIF Cleaner: Remove Photo EXIF &amp; GPS Online
				</h1>
				<p className="mx-auto my-0 max-w-2xl text-base leading-relaxed text-pretty text-(--text-secondary)">
					Private, lossless EXIF cleaner that scrubs GPS coordinates, camera
					serial numbers, XMP edit history, and timestamps from JPEG, HEIC, PNG,
					WebP, and AVIF photos in your browser with zero uploads.
				</p>
			</section>

			<CleanerWorkspace
				dropzoneHeading="Drop JPEG, HEIC, PNG, WebP, or AVIF photos to scrub EXIF & GPS"
				dropzoneSubtext="Removes camera model, timestamps, GPS & XMP locally · Display P3 / sRGB colors kept"
			/>

			<section aria-labelledby="exif-what-heading" className="mt-12 space-y-4">
				<h2
					id="exif-what-heading"
					className="m-0 text-2xl font-semibold tracking-tight text-(--text-primary)"
				>
					What EXIF &amp; XMP cleaning strips from your photos
				</h2>
				<div className="grid gap-3 md:grid-cols-3">
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							Device &amp; lens fingerprints
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Phone or camera make and model, lens specs, serial numbers,
							exposure settings, and software versions.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							GPS &amp; capture timestamps
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Exact latitude, longitude, altitude, and date/time stamps embedded
							automatically by iPhone, Android, and DSLR cameras.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							XMP &amp; IPTC edit history
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Adobe Lightroom / Photoshop XMP packets, author credits, and AI
							source tags — while preserving your ICC color profile.
						</p>
					</div>
				</div>
				<div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
					<Link
						to="/remove-gps-from-photo"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Remove GPS from Photos &amp; Videos
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/heic-metadata-remover"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Lossless iPhone HEIC Metadata Remover
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
				</div>
			</section>

			<FaqAccordion heading="Common questions" items={EXIF_FAQS} />
		</div>
	);
}
