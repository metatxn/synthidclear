import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toggleColorScheme } from "#/lib/theme";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
	{ to: "/ai-metadata-checker", label: "Checker" },
	{ to: "/remove-c2pa-metadata", label: "AI Tags" },
	{ to: "/video-metadata-remover", label: "Video" },
	{ to: "/tools", label: "All Tools" },
	{ to: "/guides", label: "Guides" },
	{ to: "/how-it-works", label: "How It Works" },
] as const;

const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

export function Header() {
	const [mobileOpen, setMobileOpen] = useState(false);
	const [supportsNativePopover, setSupportsNativePopover] = useState(true);
	const menuRef = useRef<HTMLUListElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		const menu = menuRef.current;
		if (!menu) return;

		const hasNativePopover = Object.hasOwn(HTMLElement.prototype, "popover");
		setSupportsNativePopover(hasNativePopover);

		const mq = window.matchMedia(DESKTOP_MEDIA_QUERY);

		function syncPopoverAttribute() {
			const el = menuRef.current;
			if (!el) return;
			if (mq.matches) {
				if (hasNativePopover && el.matches(":popover-open")) {
					el.hidePopover();
				}
				el.removeAttribute("popover");
				setMobileOpen(false);
			} else if (hasNativePopover) {
				el.setAttribute("popover", "auto");
			}
		}

		syncPopoverAttribute();
		mq.addEventListener("change", syncPopoverAttribute);

		function handleToggle(event: Event) {
			const toggleEvent = event as ToggleEvent;
			setMobileOpen(toggleEvent.newState === "open");
		}

		if (hasNativePopover) {
			menu.addEventListener("toggle", handleToggle);
		}

		return () => {
			mq.removeEventListener("change", syncPopoverAttribute);
			if (hasNativePopover) {
				menu.removeEventListener("toggle", handleToggle);
			}
		};
	}, []);

	// Fallback Escape and outside-click dismissal when native Popover API is unavailable
	useEffect(() => {
		if (supportsNativePopover || !mobileOpen) return;

		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				setMobileOpen(false);
				triggerRef.current?.focus();
			}
		}

		function handlePointerDown(event: PointerEvent) {
			const target = event.target as Node | null;
			if (
				target &&
				!menuRef.current?.contains(target) &&
				!triggerRef.current?.contains(target)
			) {
				setMobileOpen(false);
			}
		}

		document.addEventListener("keydown", handleKeyDown);
		document.addEventListener("pointerdown", handlePointerDown);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.removeEventListener("pointerdown", handlePointerDown);
		};
	}, [supportsNativePopover, mobileOpen]);

	function closeMobileMenu() {
		const menu = menuRef.current;
		if (
			supportsNativePopover &&
			menu?.hasAttribute("popover") &&
			menu.matches(":popover-open")
		) {
			menu.hidePopover();
		} else {
			setMobileOpen(false);
		}
	}

	return (
		<header className="glass-header sticky top-0 z-40 border-b border-(--border-color)">
			<a href="#main-content" className="skip-link visually-hidden">
				Skip to main content
			</a>

			<div className="flex w-full items-center justify-between gap-2 px-4 py-3.5 sm:px-6 md:gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:px-8">
				<Link
					to="/"
					className="flex shrink-0 items-center justify-self-start gap-2.5 text-base font-semibold tracking-tight text-(--text-primary) no-underline"
				>
					<BrandMark className="h-7 w-7 shrink-0" />
					<span>SynthIDClear</span>
				</Link>

				<nav
					aria-label="Primary"
					className="ml-auto flex items-center md:ml-0 md:justify-self-center"
				>
					<button
						ref={triggerRef}
						type="button"
						popoverTarget={supportsNativePopover ? "site-menu" : undefined}
						popoverTargetAction={supportsNativePopover ? "toggle" : undefined}
						onClick={
							supportsNativePopover
								? undefined
								: () => setMobileOpen((prev) => !prev)
						}
						aria-expanded={mobileOpen}
						aria-controls="site-menu"
						aria-label={mobileOpen ? "Close menu" : "Open menu"}
						className="site-menu-trigger header-control touch-target inline-flex cursor-pointer items-center justify-center rounded-lg border border-(--border-color) bg-(--bg-card) p-2 text-(--text-primary) md:hidden"
					>
						{mobileOpen ? (
							<X className="h-4 w-4" aria-hidden="true" />
						) : (
							<Menu className="h-4 w-4" aria-hidden="true" />
						)}
					</button>

					<ul
						ref={menuRef}
						id="site-menu"
						data-fallback-open={
							!supportsNativePopover && mobileOpen ? "true" : undefined
						}
						className="site-nav-menu m-0 list-none p-0"
					>
						<li className="md:hidden">
							<Link
								to="/"
								onClick={closeMobileMenu}
								activeProps={{
									className:
										"bg-(--bg-surface) text-(--text-primary) font-semibold",
								}}
								inactiveProps={{
									className:
										"text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-surface)/60",
								}}
								className="touch-target flex items-center rounded-lg px-3 py-2 text-sm no-underline"
							>
								Image Cleaner
							</Link>
						</li>
						{NAV_LINKS.map((item) => (
							<li key={item.to}>
								<Link
									to={item.to}
									onClick={closeMobileMenu}
									activeProps={{
										className:
											"bg-(--bg-surface) text-(--text-primary) font-semibold",
									}}
									inactiveProps={{
										className:
											"text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-surface)/60",
									}}
									className="touch-target flex items-center whitespace-nowrap rounded-lg px-3 py-2 text-sm no-underline md:inline-flex md:px-2 md:py-1.5 lg:px-3"
								>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<div className="flex items-center justify-self-end gap-2">
					<button
						type="button"
						onClick={toggleColorScheme}
						className="header-control theme-toggle touch-target inline-flex cursor-pointer items-center justify-center rounded-lg border border-(--border-color) bg-(--bg-card) px-2.5 py-1.5 text-xs font-medium text-(--text-secondary) hover:border-(--text-primary) hover:text-(--text-primary)"
					>
						<span className="theme-to-dark items-center gap-1.5">
							<Moon className="h-3.5 w-3.5" aria-hidden="true" />
							<span className="hidden sm:inline">Dark</span>
							<span className="visually-hidden">Switch to dark theme</span>
						</span>
						<span className="theme-to-light items-center gap-1.5">
							<Sun className="h-3.5 w-3.5" aria-hidden="true" />
							<span className="hidden sm:inline">Light</span>
							<span className="visually-hidden">Switch to light theme</span>
						</span>
					</button>
				</div>
			</div>
		</header>
	);
}
