import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CleanerWorkspace } from "#/components/CleanerWorkspace";
import { FaqAccordion, type FaqItem } from "#/components/FaqAccordion";
import { JsonLd } from "#/components/JsonLd";
import { AUDIO_ACCEPT } from "#/lib/format";
import {
	buildBreadcrumbSchema,
	buildFaqSchema,
	buildHowToSchema,
	buildRouteHead,
	buildSoftwareAppSchema,
} from "#/lib/seo";

const AUDIO_STEPS = [
	"Drop your MP3, WAV, FLAC, OGG, M4A, or AAC audio files into the local cleaner above.",
	"Inspect every ID3v2/TXXX tag, Vorbis comment, RIFF INFO chunk, lyric frame, and embedded cover image on your device.",
	"Click Clean Audio (or switch Options to AI tags & prompts only if you want to keep standard track title and artist fields).",
	"Verify 0 remaining metadata items in After Clean and download your bit-exact cleaned audio track.",
] as const;

const AUDIO_FEATURES = [
	"Losslessly strips ID3v1/ID3v2, custom TXXX frames, Vorbis comments, RIFF INFO, and M4A atoms",
	"Removes embedded cover art, lyrics, creation dates, and AI generator tags (Suno, Udio, ElevenLabs)",
	"Copies encoded PCM, MP3, FLAC, Opus, Vorbis, and AAC audio packets with 0% re-encoding",
	"100% private browser Web Worker execution with zero server uploads",
] as const;

const AUDIO_FAQS: readonly FaqItem[] = [
	{
		question: "Which audio formats can I clean without losing audio quality?",
		answer:
			"SynthIDClear losslessly strips hidden tags from MP3, WAV, FLAC, OGG, M4A, and AAC files directly in your browser. Encoded audio packets are copied untouched with zero re-encoding.",
	},
	{
		question:
			"What hidden metadata lives inside MP3, WAV, FLAC, and M4A files?",
		answer:
			"Audio files often carry ID3v1/ID3v2 frames, custom TXXX tags, Vorbis comments, RIFF INFO chunks, embedded cover art, lyrics, encoder vendor strings, creation dates, and AI generator credits (such as Suno, Udio, or ElevenLabs).",
	},
	{
		question: "Does removing audio metadata erase invisible audio watermarks?",
		answer:
			"No. Metadata cleaning strips container tags, embedded artwork, and headers, while imperceptible audio watermarks (such as SynthID Audio) are embedded in the audio waveform itself.",
	},
	{
		question: "Are my audio files uploaded to a server?",
		answer:
			"Never. All parsing, tag removal, and post-clean verification run 100% locally in your browser with zero uploads.",
	},
];

export const Route = createFileRoute("/audio-metadata-remover")({
	head: () =>
		buildRouteHead({
			title:
				"Audio Metadata Remover: MP3, WAV, FLAC, OGG & M4A (No Upload) | SynthIDClear",
			description:
				"Losslessly strip ID3 tags, Vorbis comments, RIFF INFO, cover art, lyrics, and AI audio tags from MP3, WAV, FLAC, OGG, M4A, and AAC files in your browser.",
			path: "/audio-metadata-remover",
		}),
	component: AudioMetadataRemoverPage,
});

function AudioMetadataRemoverPage() {
	return (
		<div className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6">
			<JsonLd
				data={buildBreadcrumbSchema([
					{ name: "Home", path: "/" },
					{ name: "All Free Tools", path: "/tools" },
					{ name: "Audio Metadata Remover", path: "/audio-metadata-remover" },
				])}
			/>
			<JsonLd
				data={buildSoftwareAppSchema({
					name: "SynthIDClear — In-Browser Audio Metadata Remover",
					description:
						"Lossless in-browser MP3, WAV, FLAC, OGG, M4A, and AAC metadata remover with zero uploads.",
					path: "/audio-metadata-remover",
					featureList: AUDIO_FEATURES,
				})}
			/>
			<JsonLd
				data={buildHowToSchema({
					name: "How to remove audio metadata losslessly",
					description:
						"Strip ID3, Vorbis, RIFF INFO, cover art, and AI generator tags from MP3, WAV, FLAC, OGG, and M4A files in your browser.",
					path: "/audio-metadata-remover",
					steps: AUDIO_STEPS,
				})}
			/>
			<JsonLd data={buildFaqSchema(AUDIO_FAQS)} />

			<section className="mx-auto flex max-w-3xl flex-col gap-3 text-center">
				<h1 className="m-0 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-(--text-primary) sm:text-4xl">
					Audio Metadata Remover (MP3, WAV, FLAC, OGG &amp; M4A)
				</h1>
				<p className="mx-auto my-0 max-w-2xl text-base leading-relaxed text-pretty text-(--text-secondary)">
					Strip ID3 tags, Vorbis comments, RIFF INFO, embedded cover art,
					lyrics, and AI generator tags from audio files right in your browser
					with zero uploads and zero re-encoding.
				</p>
			</section>

			<CleanerWorkspace
				accept={AUDIO_ACCEPT}
				dropzoneHeading="Drop MP3, WAV, FLAC, OGG, M4A, or AAC files here"
				dropzoneSubtext="100% lossless tag & cover art stripping · Stays on your device"
				hideSampleButton
			/>

			<section aria-labelledby="audio-tags-heading" className="space-y-4">
				<h2
					id="audio-tags-heading"
					className="m-0 text-2xl font-semibold tracking-tight text-(--text-primary)"
				>
					Audio metadata tags removed by format
				</h2>
				<div className="grid gap-3 md:grid-cols-3">
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							MP3, M4A &amp; AAC
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Strips <code className="font-mono text-xs">ID3v1</code>/
							<code className="font-mono text-xs">ID3v2</code> frames, custom{" "}
							<code className="font-mono text-xs">TXXX</code> user fields,
							embedded cover art, lyrics, and Apple/QuickTime{" "}
							<code className="font-mono text-xs">ilst</code> atoms.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							WAV, FLAC &amp; OGG
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Clears <code className="font-mono text-xs">RIFF INFO</code> chunks
							(<code className="font-mono text-xs">IART</code>,{" "}
							<code className="font-mono text-xs">ICMT</code>,{" "}
							<code className="font-mono text-xs">ICRD</code>), Vorbis comments,
							and generator vendor strings while keeping bit-exact PCM or FLAC
							packets.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							AI audio exports (Suno, Udio, ElevenLabs)
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Removes generator software credits, prompt lyrics, and artwork
							headers. Note that waveform watermarks like Google SynthID Audio
							live in the audio signal itself and are not metadata.
						</p>
					</div>
				</div>
				<div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
					<Link
						to="/ai-audio-metadata"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Guide: AI Audio Metadata (Suno, Udio &amp; Lyria)
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/mute-extract-audio"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Extract clean audio from video
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/can-you-remove-synthid"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Metadata vs. SynthID watermarks
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
				</div>
			</section>

			<FaqAccordion heading="Common questions" items={AUDIO_FAQS} />
		</div>
	);
}
