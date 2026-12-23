import { useEffect, useRef, useState } from "react";
import { asset } from "../config";
import { cx } from "../lib/cx";
import { Close, Menu } from "./Icon";
import { LinkButton } from "./LinkButton";
import { Logo } from "./Logo";
import { waitlistUrl } from "./waitlist/WaitlistContext";
import "./Navbar.css";

const LINKS = [
	{ path: "/", label: "Home" },
	{ path: "/for-universities/", label: "For Universities" },
	{ path: "/programme-areas/", label: "Programme Areas" },
	{ path: "/about/", label: "About" },
	{ path: "/contact/", label: "Contact" },
];

export function Navbar({ path }: { path: string }) {
	const [scrolled, setScrolled] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const toggleRef = useRef<HTMLButtonElement>(null);
	const headerRef = useRef<HTMLElement>(null);

	// Transparent over the dark page header; solid white once the page scrolls.
	useEffect(() => {
		const update = () => setScrolled(window.scrollY > 24);
		update();
		window.addEventListener("scroll", update, { passive: true });
		return () => window.removeEventListener("scroll", update);
	}, []);

	// Escape, a press outside, or moving focus away closes the mobile menu.
	useEffect(() => {
		if (!menuOpen) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key !== "Escape") return;
			setMenuOpen(false);
			toggleRef.current?.focus();
		};
		const onOutside = (e: Event) => {
			if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
		};
		document.addEventListener("keydown", onKey);
		document.addEventListener("pointerdown", onOutside);
		document.addEventListener("focusin", onOutside);
		return () => {
			document.removeEventListener("keydown", onKey);
			document.removeEventListener("pointerdown", onOutside);
			document.removeEventListener("focusin", onOutside);
		};
	}, [menuOpen]);

	// Pages that contain the form scroll to it; others go to the waitlist page.
	const joinHref = path === "/" || path === "/join-the-waitlist/" ? "#waitlist" : waitlistUrl();

	return (
		<header
			ref={headerRef}
			className={cx("nav", scrolled || menuOpen ? "nav--scrolled" : "nav--overlay", menuOpen && "is-open")}>
			<nav className="nav__inner" aria-label="Primary">
				<a className="nav__brand" href={asset("")} aria-label="CareerJump home">
					<span className="nav__logo nav__logo--light">
						<Logo tone="light" fetchPriority="high" />
					</span>
					<span className="nav__logo nav__logo--dark" aria-hidden="true">
						<Logo />
					</span>
				</a>
				<ul className="nav__links" id="nav-links">
					{LINKS.map((l) => (
						<li key={l.path}>
							<a
								className="nav__link"
								href={asset(l.path)}
								aria-current={path === l.path ? "page" : undefined}
								data-section={l.path !== "/" && path.startsWith(l.path) ? "" : undefined}>
								{l.label}
							</a>
						</li>
					))}
				</ul>
				<LinkButton size="sm" className="nav__cta" href={joinHref} onClick={() => setMenuOpen(false)}>
					Join Waitlist
				</LinkButton>
				<button
					ref={toggleRef}
					type="button"
					className="nav__toggle"
					aria-expanded={menuOpen}
					aria-controls="nav-links"
					aria-label={menuOpen ? "Close menu" : "Open menu"}
					onClick={() => setMenuOpen((o) => !o)}>
					{menuOpen ? <Close size={22} /> : <Menu size={22} />}
				</button>
			</nav>
		</header>
	);
}
