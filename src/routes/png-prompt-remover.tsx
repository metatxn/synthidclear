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

const PNG_STEPS = [
	"Drop your Stable Diffusion, ComfyUI, NovelAI, or Midjourney PNG images into the local cleaner above.",
	"Inspect detected tEXt, iTXt, and zTXt chunks (such as parameters, prompt, workflow, Description, and C2PA caBX).",
	"Click Clean Image (or Clean All for a batch) to remove every prompt and workflow chunk losslessly.",
	"Verify After Clean (0) and download your cleaned PNG with original 16-bit color, transparency, and ICC profile intact.",
] as const;

const PNG_FEATURES = [
	"Removes Automatic1111, Forge, and InvokeAI parameters chunks (prompts, negative prompts, seeds, CFG, model hashes)",
	"Strips full ComfyUI JSON prompt and node workflow graphs from PNG tEXt, iTXt, and zTXt chunks",
	"Removes Midjourney Description/Author/Job ID chunks and C2PA caBX manifests losslessly",
	"Preserves PNG alpha transparency, 16-bit depth, and iCCP color profiles locally with zero uploads",
] as const;

const PNG_FAQS: readonly FaqItem[] = [
	{
		question: "How do Stable Diffusion and ComfyUI save prompts inside PNGs?",
		answer:
			"Tools like Automatic1111, Forge, NovelAI, and ComfyUI embed your prompts, seeds, model hashes, and full node workflows inside hidden PNG text chunks (tEXt, iTXt, and zTXt) alongside the image pixel data.",
	},
	{
		question:
			"Does SynthIDClear remove both plain and compressed PNG prompt data?",
		answer:
			"Yes. SynthIDClear detects and removes all plain (tEXt), international UTF-8 (iTXt), and zlib-compressed (zTXt) PNG prompt chunks along with any embedded C2PA caBX, XMP, or eXIf blocks.",
	},
	{
		question: "Are transparency and original PNG colors preserved?",
		answer:
			"Yes. SynthIDClear keeps IHDR, IDAT, alpha transparency (tRNS), 16-bit fidelity, and ICC color profiles (iCCP) untouched while slicing out only metadata chunks.",
	},
	{
		question: "Can I clean a batch of ComfyUI PNGs without uploading them?",
		answer:
			"Yes. Drop dozens of PNG files at once. Everything runs inside a local browser Web Worker with zero uploads so your private prompts and node graphs never leave your device.",
	},
];

export const Route = createFileRoute("/png-prompt-remover")({
	head: () =>
		buildRouteHead({
			title: "Remove PNG Prompts & ComfyUI Metadata Online | SynthIDClear",
			description:
				"Delete saved Stable Diffusion prompts, seeds, and ComfyUI workflow data from PNG images 100% locally in your browser without re-encoding.",
			path: "/png-prompt-remover",
		}),
	component: PngPromptRemoverPage,
});

function PngPromptRemoverPage() {
	return (
		<div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
			<JsonLd
				data={buildBreadcrumbSchema([
					{ name: "Home", path: "/" },
					{ name: "Remove PNG Prompts", path: "/png-prompt-remover" },
				])}
			/>
			<JsonLd
				data={buildSoftwareAppSchema({
					name: "SynthIDClear — PNG Prompt Remover",
					description:
						"Inspect and losslessly remove saved Stable Diffusion prompts and ComfyUI workflow data from PNG images locally.",
					path: "/png-prompt-remover",
					featureList: PNG_FEATURES,
				})}
			/>
			<JsonLd
				data={buildHowToSchema({
					name: "How to remove Stable Diffusion and ComfyUI prompts from PNGs",
					description:
						"Delete tEXt, iTXt, zTXt prompt chunks and ComfyUI JSON workflow graphs from PNG files locally with zero pixel loss.",
					path: "/png-prompt-remover",
					steps: PNG_STEPS,
				})}
			/>
			<JsonLd data={buildFaqSchema(PNG_FAQS)} />

			<section className="mx-auto mb-8 flex max-w-3xl flex-col gap-3 text-center">
				<h1 className="m-0 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-(--text-primary) sm:text-4xl">
					Remove PNG Prompts &amp; ComfyUI Workflow Data
				</h1>
				<p className="mx-auto my-0 max-w-2xl text-base leading-relaxed text-pretty text-(--text-secondary)">
					Clean saved prompts, seeds, and ComfyUI workflow graphs out of PNG
					images locally with zero pixel re-encoding and zero uploads.
				</p>
			</section>

			<section
				aria-label="Short answer"
				className="mx-auto mb-8 max-w-3xl rounded-2xl border border-(--border-color) bg-(--bg-surface) px-5 py-4"
			>
				<p className="m-0 text-xs font-semibold tracking-wide text-(--brand-color) uppercase">
					How PNG prompt removal works
				</p>
				<p className="mt-1.5 mb-0 text-sm leading-relaxed text-(--text-primary)">
					Stable Diffusion, ComfyUI, and Midjourney write prompts, seeds, model
					hashes, and full node graphs into ancillary PNG chunks (
					<code className="font-mono text-xs">tEXt</code>,{" "}
					<code className="font-mono text-xs">iTXt</code>,{" "}
					<code className="font-mono text-xs">zTXt</code>) outside the{" "}
					<code className="font-mono text-xs">IDAT</code> pixel stream.
					SynthIDClear removes those chunks losslessly so transparency and pixel
					quality stay identical.
				</p>
			</section>

			<CleanerWorkspace
				dropzoneHeading="Drop Stable Diffusion, ComfyUI, or Midjourney PNGs here"
				dropzoneSubtext="Removes tEXt, iTXt, zTXt prompt chunks & C2PA losslessly · Transparency & 16-bit fidelity kept"
			/>

			<section aria-labelledby="png-chunks-heading" className="mt-12 space-y-4">
				<h2
					id="png-chunks-heading"
					className="m-0 text-2xl font-semibold tracking-tight text-(--text-primary)"
				>
					PNG prompt &amp; workflow chunks removed
				</h2>
				<div className="grid gap-3 md:grid-cols-3">
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							Automatic1111 &amp; Forge
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Strips <code className="font-mono text-xs">parameters</code> text
							chunks holding positive/negative prompts, CFG scale, sampler,
							seed, and checkpoint hashes.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							ComfyUI node graphs
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Deletes embedded JSON{" "}
							<code className="font-mono text-xs">prompt</code> and{" "}
							<code className="font-mono text-xs">workflow</code> chunks so your
							custom node pipelines stay private.
						</p>
					</div>
					<div className="space-y-1.5 rounded-xl border border-(--border-color) bg-(--bg-card) p-4">
						<h3 className="m-0 text-sm font-semibold text-(--text-primary)">
							NovelAI, Midjourney &amp; C2PA
						</h3>
						<p className="m-0 text-sm leading-relaxed text-(--text-secondary)">
							Cleans plain (<code className="font-mono text-xs">tEXt</code>),
							international (<code className="font-mono text-xs">iTXt</code>),
							compressed (<code className="font-mono text-xs">zTXt</code>), and{" "}
							<code className="font-mono text-xs">caBX</code> C2PA chunks.
						</p>
					</div>
				</div>
				<div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
					<Link
						to="/midjourney-metadata"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Guide: Midjourney Image Metadata
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/ai-metadata-checker"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Inspect PNG Chunks &amp; Size
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
					<Link
						to="/ai-metadata-matrix"
						className="inline-flex items-center gap-1 font-semibold text-(--brand-color) no-underline hover:underline"
					>
						Compare 12 AI Generators (2026 Matrix)
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</Link>
				</div>
			</section>

			<section aria-labelledby="png-steps-heading" className="mt-12 space-y-4">
				<h2
					id="png-steps-heading"
					className="m-0 text-2xl font-semibold tracking-tight text-(--text-primary)"
				>
					How to strip PNG prompts without losing quality
				</h2>
				<ol className="m-0 flex max-w-3xl list-decimal flex-col gap-2 pl-5 text-sm leading-relaxed text-(--text-secondary) marker:font-semibold marker:text-(--text-primary)">
					{PNG_STEPS.map((step) => (
						<li key={step}>{step}</li>
					))}
				</ol>
			</section>

			<FaqAccordion heading="Common questions" items={PNG_FAQS} />
		</div>
	);
}
