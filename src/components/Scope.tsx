import { useEffect, useRef, useState } from "react";
import { DIGITAL_TOOLS, SCOPE } from "../data/profile";
import { cx } from "../lib/cx";
import { Chat, Check, Clock, Globe, GraduationCap, Sparkles, TrendingUp, Users } from "./Icon";
import { Photo } from "./Photo";

/** A pinned photo that changes to match the point being read. */
export function ScopeStory() {
	const list = useRef<HTMLUListElement>(null);
	const [active, setActive] = useState(0);

	useEffect(() => {
		const items = Array.from(list.current?.children ?? []);
		const reached = new Set<Element>();
		// Every point whose top has passed the middle of the screen has been reached; the last one is current.
		// Counting them, rather than catching each crossing, stays right after a jump or a fast scroll.
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((e) => (e.isIntersecting ? reached.add(e.target) : reached.delete(e.target)));
				setActive(Math.max(0, reached.size - 1));
			},
			{ rootMargin: "100000px 0px -46% 0px" },
		);
		items.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, []);

	return (
		<div className="story">
			<div className="story__frame" aria-hidden="true">
				{SCOPE.map((s, i) => (
					<div key={s.title} className={cx("story__photo", i <= active && "is-in")}>
						<Photo name={s.photo} alt="" sizes="(min-width: 900px) 600px, 100vw" />
					</div>
				))}
				<div className="story__marks">
					{SCOPE.map((s, i) => (
						<span key={s.title} className={cx(i === active && "is-current")} />
					))}
				</div>
			</div>
			<ul className="story__list" ref={list}>
				{SCOPE.map((s, i) => (
					<li key={s.title} className={cx(i === active && "is-current")}>
						<h3>{s.title}</h3>
						<p>{s.text}</p>
					</li>
				))}
			</ul>
		</div>
	);
}

const TOOL_ICONS = [Globe, Users, Check, Sparkles, GraduationCap, Clock, Chat, TrendingUp];

/** The tools, laid out as tiles in a browser window. */
export const DigitalTools = () => (
	<div className="toolkit">
		<div className="toolkit__bar">
			<span aria-hidden="true" />
			<h3>Digital tools we can agree with you</h3>
		</div>
		<ul>
			{DIGITAL_TOOLS.map((t, i) => {
				const Icon = TOOL_ICONS[i];
				return (
					<li key={t}>
						<Icon size={24} />
						{t}
					</li>
				);
			})}
		</ul>
	</div>
);
