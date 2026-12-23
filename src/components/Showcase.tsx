import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cx } from "../lib/cx";
import { Photo, type PhotoName } from "./Photo";

export interface ShowcaseItem {
	title: string;
	text: string;
	points?: string[];
	photo: PhotoName;
}

/** Tabs on one side, a large photo on the other. On phones it becomes a plain stack of photo cards. */
export function Showcase({ label, items, numbered }: { label: string; items: ShowcaseItem[]; numbered?: boolean }) {
	const id = useId();
	const [active, setActive] = useState(0);
	const tabs = useRef<Array<HTMLButtonElement | null>>([]);

	const onKeyDown = (e: KeyboardEvent) => {
		const last = items.length - 1;
		const target =
			e.key === "ArrowDown" ? (active === last ? 0 : active + 1)
			: e.key === "ArrowUp" ? (active === 0 ? last : active - 1)
			: e.key === "Home" ? 0
			: e.key === "End" ? last
			: -1;
		if (target < 0) return;
		e.preventDefault();
		setActive(target);
		tabs.current[target]?.focus();
	};

	return (
		<>
			<div className="showcase">
				<div className="showcase__tabs" role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKeyDown}>
					{items.map((item, i) => (
						<button
							key={item.title}
							ref={(el) => {
								tabs.current[i] = el;
							}}
							type="button"
							role="tab"
							id={`${id}-tab-${i}`}
							aria-selected={i === active}
							aria-controls={`${id}-panel-${i}`}
							tabIndex={i === active ? 0 : -1}
							className={cx("showcase__tab", i === active && "is-active")}
							onClick={() => setActive(i)}>
							{numbered && <span className="showcase__num">{i + 1}</span>}
							{item.title}
						</button>
					))}
				</div>
				<div className="showcase__panels">
					{items.map((item, i) => (
						<div
							key={item.title}
							role="tabpanel"
							id={`${id}-panel-${i}`}
							aria-labelledby={`${id}-tab-${i}`}
							className={cx("showcase__panel", i === active && "is-active")}
							aria-hidden={i !== active}>
							<Photo name={item.photo} sizes="(min-width: 1240px) 760px, 60vw" />
							<div className="showcase__text">
								<p>{item.text}</p>
								{item.points && (
									<ul className="ticks">
										{item.points.map((p) => (
											<li key={p}>{p}</li>
										))}
									</ul>
								)}
							</div>
						</div>
					))}
				</div>
			</div>
			<ol className="showcase-stack">
				{items.map((item, i) => (
					<li key={item.title} className="media-card">
						<Photo name={item.photo} sizes="100vw" />
						<div className="media-card__body">
							<h3>
								{numbered && `${i + 1}. `}
								{item.title}
							</h3>
							<p>{item.text}</p>
							{item.points && (
								<ul className="ticks">
									{item.points.map((p) => (
										<li key={p}>{p}</li>
									))}
								</ul>
							)}
						</div>
					</li>
				))}
			</ol>
		</>
	);
}
