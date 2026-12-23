import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "../lib/cx";
import { ChevronLeft, ChevronRight } from "./Icon";

interface Props {
	label: string;
	items: Array<{ key: string; content: ReactNode }>;
	/** "wide" shows larger items than "cards"; "focus" centres one item and turns its neighbours away. */
	variant?: "cards" | "wide" | "focus";
	/** Item shown first on wide screens, so a centred row is not half empty. */
	start?: number;
}

/** Scroll position at which each item rests, whatever padding the row has. */
const itemOffsets = (el: HTMLElement) => {
	const items = Array.from(el.children) as HTMLElement[];
	return items.map((c) => c.offsetLeft - items[0].offsetLeft);
};

/** Swipeable row built on native scroll snapping, with buttons and a position bar. */
export function Slider({ label, items, variant = "cards", start = 0 }: Props) {
	const track = useRef<HTMLUListElement>(null);
	const prev = useRef<HTMLButtonElement>(null);
	const next = useRef<HTMLButtonElement>(null);
	const [index, setIndex] = useState(0);
	const [ends, setEnds] = useState({ start: true, end: false });
	const [status, setStatus] = useState("");

	useEffect(() => {
		const el = track.current;
		if (!el) return;
		let frame = 0;
		let settle = 0;
		let settled = 0;
		const measure = () => {
			frame = 0;
			const left = el.scrollLeft;
			const max = el.scrollWidth - el.clientWidth;
			const offsets = itemOffsets(el).map((o) => Math.abs(o - left));
			const current = max > 4 && left >= max - 4 ? items.length - 1 : offsets.indexOf(Math.min(...offsets));
			setIndex(current);
			setEnds({ start: left <= 4, end: left >= max - 4 });
			return current;
		};
		const onScroll = () => {
			frame ||= requestAnimationFrame(measure);
			window.clearTimeout(settle);
			settle = window.setTimeout(() => {
				const current = measure();
				if (current !== settled) setStatus(`Item ${current + 1} of ${items.length}`);
				settled = current;
			}, 180);
		};
		if (start && window.matchMedia("(min-width: 900px)").matches) {
			el.scrollTo({ left: itemOffsets(el)[start], behavior: "instant" });
		}
		settled = measure();
		el.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			cancelAnimationFrame(frame);
			window.clearTimeout(settle);
			el.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, [items.length, start]);

	// A button that becomes disabled would drop keyboard focus; hand it to the other one.
	useEffect(() => {
		if (ends.end && document.activeElement === next.current) prev.current?.focus();
		if (ends.start && document.activeElement === prev.current) next.current?.focus();
	}, [ends]);

	const go = (step: 1 | -1) => {
		const el = track.current;
		if (!el) return;
		const at = el.scrollLeft;
		const lefts = itemOffsets(el);
		const target = step > 0 ? lefts.find((l) => l > at + 8) : lefts.filter((l) => l < at - 8).pop();
		el.scrollTo({ left: target ?? (step > 0 ? el.scrollWidth : 0) });
	};

	return (
		<div className={cx("slider", `slider--${variant}`)} role="region" aria-roledescription="carousel" aria-label={label}>
			<ul className="slider__track" ref={track} tabIndex={0} aria-label={label}>
				{items.map((item) => (
					<li key={item.key} className="slider__item">
						{item.content}
					</li>
				))}
			</ul>
			<div className={cx("slider__bar", ends.start && ends.end && "is-idle")}>
				<div className="slider__marks" aria-hidden="true">
					{items.map((item, i) => (
						<span key={item.key} className={cx(i === index && "is-current")} />
					))}
				</div>
				<div className="slider__buttons">
					<button ref={prev} type="button" aria-label={`Previous: ${label}`} disabled={ends.start} onClick={() => go(-1)}>
						<ChevronLeft size={22} />
					</button>
					<button ref={next} type="button" aria-label={`Next: ${label}`} disabled={ends.end} onClick={() => go(1)}>
						<ChevronRight size={22} />
					</button>
				</div>
			</div>
			<p className="sr-only" role="status">
				{status}
			</p>
		</div>
	);
}
