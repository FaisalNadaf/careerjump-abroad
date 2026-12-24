import { useEffect, useRef, useState } from "react";
import { asset } from "../config";
import { ALUMNI_EMPLOYERS, AWARDS, CLIENTS, GROUP_FIGURES, type Organisation } from "../data/partnership";
import { Sparkles } from "./Icon";
import { Photo } from "./Photo";

/** Counts up once when it comes into view. The page is served with the final value. */
function CountUp({ value }: { value: string }) {
	const ref = useRef<HTMLSpanElement>(null);
	const [shown, setShown] = useState(value);

	useEffect(() => {
		const match = /^([\d,]+)\+$/.exec(value);
		const el = ref.current;
		if (!el || !match || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const target = Number(match[1].replace(/,/g, ""));
		let frame = 0;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			const from = performance.now();
			const tick = (now: number) => {
				const t = Math.min(1, (now - from) / 1400);
				setShown(t < 1 ? `${Math.round(target * (1 - (1 - t) ** 3)).toLocaleString("en-IN")}+` : value);
				if (t < 1) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		});
		observer.observe(el);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [value]);

	return (
		<>
			<span ref={ref} aria-hidden="true">
				{shown}
			</span>
			<span className="sr-only">{value}</span>
		</>
	);
}

const Names = ({ title, names }: { title: string; names: Organisation[] }) => (
	<div>
		<h3>{title}</h3>
		<ul>
			{names.map((n) => (
				<li key={n.name}>
					<img
						src={asset(`images/logos/${n.logo}`)}
						alt={n.showName ? "" : n.name}
						width={n.w}
						height={n.h}
						loading="lazy"
						decoding="async"
					/>
					{n.showName && <span>{n.name}</span>}
				</li>
			))}
		</ul>
	</div>
);

/** Published figures, awards and organisations for the wider group. */
export const GroupRecord = () => (
	<div className="record">
		<div className="record__board">
			<Photo name="developer-at-desk" alt="" sizes="(min-width: 1240px) 1240px, 100vw" />
			<dl>
				{GROUP_FIGURES.map((f) => (
					<div key={f.label}>
						<dt>{f.label}</dt>
						<dd>
							<CountUp value={f.value} />
						</dd>
					</div>
				))}
			</dl>
		</div>
		<h3 className="sr-only">Recognition</h3>
		<ul className="record__awards">
			{AWARDS.map((a) => (
				<li key={a.year}>
					<span className="record__medal">
						<Sparkles size={26} />
					</span>
					<p>
						<strong>{a.title}</strong>
						{a.org}, {a.year}
					</p>
				</li>
			))}
		</ul>
		<div className="record__names">
			<Names title="Cubiccode has worked for" names={CLIENTS} />
			<Names title="People trained at the institute work at" names={ALUMNI_EMPLOYERS} />
		</div>
	</div>
);
