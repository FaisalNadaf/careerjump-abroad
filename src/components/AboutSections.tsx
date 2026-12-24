import { useEffect, useRef } from "react";
import { asset } from "../config";
import { MISSION, OBJECTIVES, VISION } from "../data/profile";
import { Pin } from "./Icon";
import { Photo } from "./Photo";
import { Slider } from "./Slider";

/** Vision and mission: large offset photos, each with a card laid over its edge. */
export const Statements = () => (
	<div className="duo">
		<article className="duo__row">
			<div className="duo__photo">
				<Photo name="commuter-with-laptop" alt="" sizes="(min-width: 900px) 760px, 100vw" />
			</div>
			<div className="duo__card duo__card--dark">
				<h3>Our vision</h3>
				<p>{VISION}</p>
			</div>
		</article>
		<article className="duo__row">
			<div className="duo__photo">
				<Photo name="evening-video-class" alt="" sizes="(min-width: 900px) 760px, 100vw" />
			</div>
			<div className="duo__card">
				<h3>Our mission</h3>
				<p>{MISSION}</p>
			</div>
		</article>
	</div>
);

/** Objectives: the centred card faces forward and its neighbours turn away. */
export const Objectives = () => (
	<Slider
		label="Our objectives"
		variant="focus"
		start={1}
		items={OBJECTIVES.map((o) => ({
			key: o.text,
			content: (
				<article className="objective">
					<Photo name={o.photo} alt="" sizes="(min-width: 700px) 560px, 80vw" />
					<p>{o.text}</p>
				</article>
			),
		}))}
	/>
);

/** Positions on the two world-map images (Robinson projection centred on 11°E, viewBox 1240 × 527). */
const MAP = { w: 1240, h: 527 };
const HOME = [848, 222] as const;
/** In the order the routes are drawn. `at` is the end of the route, `bend` the height its curve is pulled
    to (each has its own, so routes do not cross) and `label` the start of the name. */
const PINS: Array<{
	name: string;
	at: [number, number];
	bend: number;
	label: [number, number];
	anchor?: "end" | "middle";
	leader?: [number, number];
}> = [
	{ name: "Singapore", at: [939.6, 302], bend: 188, label: [908, 326], anchor: "end", leader: [912, 320] },
	{ name: "Germany", at: [617.9, 108], bend: 75, label: [618, 58], anchor: "middle", leader: [618, 64] },
	{ name: "France", at: [593.7, 124.5], bend: 105, label: [560, 142], anchor: "end", leader: [564, 138] },
	{ name: "United Kingdom", at: [583.7, 102], bend: 40, label: [560, 83], anchor: "end", leader: [564, 80] },
	{ name: "Ireland", at: [564.6, 100], bend: 5, label: [551, 106], anchor: "end" },
	{ name: "Australia", at: [1032, 402], bend: 152, label: [1032, 429], anchor: "middle" },
	{ name: "United States", at: [272, 150], bend: 130, label: [272, 176], anchor: "middle" },
	{ name: "Canada", at: [295, 88], bend: -140, label: [295, 114], anchor: "middle" },
];

/** Drawn once per route, from the bottom up: dark edge, glow, line, then the light that travels along it. */
const LAYERS = ["casing", "glow", "route", "trail", "spark"] as const;

/** Countries we aim to work in: raised out of the world map, with a route from India to each.
    The routes are drawn each time the map scrolls into view, and stay still for reduced motion.
    The names are on the map on wide screens and in the list on small ones. */
export function ReachMap({ countries }: { countries: string[] }) {
	const mapRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const map = mapRef.current;
		if (!map) return;
		if (!("IntersectionObserver" in window)) {
			map.classList.add("is-on");
			return;
		}
		// Starts when a good part of the map is visible; resets once it is fully off screen.
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.intersectionRatio >= 0.4) map.classList.add("is-on");
				else if (!entry.isIntersecting) map.classList.remove("is-on");
			},
			{ threshold: [0, 0.4] },
		);
		io.observe(map);
		return () => io.disconnect();
	}, []);

	return (
		<div className="reachmap">
			<div className="reachmap__map" ref={mapRef} aria-hidden="true">
				<img src={asset("images/world-map.svg")} alt="" width={MAP.w} height={MAP.h} loading="lazy" decoding="async" />
				<img
					className="reachmap__raised"
					src={asset("images/world-map-countries.svg")}
					alt=""
					width={MAP.w}
					height={MAP.h}
					loading="lazy"
					decoding="async"
				/>
				<svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} focusable="false">
					<defs>
						{[
							["reach-west", 272],
							["reach-east", 1032],
						].map(([id, end]) => (
							<linearGradient key={id} id={String(id)} gradientUnits="userSpaceOnUse" x1={HOME[0]} y1={0} x2={end} y2={0}>
								<stop className="reachmap__from" offset="0" />
								<stop className="reachmap__to" offset="0.5" />
							</linearGradient>
						))}
					</defs>
					<g>
						{PINS.map(({ name, at: [x, y], bend }) => (
							<g key={name} className="reachmap__trip">
								{LAYERS.map((layer) => (
									<path
										key={layer}
										className={`reachmap__${layer}`}
										d={`M${HOME.join(" ")}Q${(HOME[0] + x) / 2} ${bend} ${x} ${y}`}
										pathLength={1}
										stroke={layer === "route" ? `url(#reach-${x < HOME[0] ? "west" : "east"})` : undefined}
									/>
								))}
							</g>
						))}
					</g>
					<g>
						{PINS.map((p) => (
							<g key={p.name} className="reachmap__pin">
								<circle className="reachmap__ring" cx={p.at[0]} cy={p.at[1]} r={6} />
								<g className="reachmap__name">
									{p.leader && <path className="reachmap__leader" d={`M${p.at.join(" ")}L${p.leader.join(" ")}`} />}
									<text x={p.label[0]} y={p.label[1]} textAnchor={p.anchor}>
										{p.name}
									</text>
								</g>
								<circle className="reachmap__dot" cx={p.at[0]} cy={p.at[1]} r={5} />
							</g>
						))}
					</g>
					<g className="reachmap__home">
						<circle className="reachmap__pulse" cx={HOME[0]} cy={HOME[1]} r={15} />
						<circle className="reachmap__halo" cx={HOME[0]} cy={HOME[1]} r={15} />
						<circle cx={HOME[0]} cy={HOME[1]} r={7} />
						<text x={820} y={264} textAnchor="end">
							India
						</text>
					</g>
				</svg>
			</div>
			<ul className="reachmap__list">
				{countries.map((c) => (
					<li key={c}>
						<Pin size={16} /> {c}
					</li>
				))}
			</ul>
		</div>
	);
}
